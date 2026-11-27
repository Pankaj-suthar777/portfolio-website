import { htmlToDOM, type DOMNode } from "html-react-parser";

export const publicationDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  year: "numeric",
  timeZone: "UTC",
});

export const archiveDate = new Intl.DateTimeFormat("en-US", {
  month: "short",
  day: "2-digit",
  timeZone: "UTC",
});

function textFromNodes(nodes: DOMNode[]): string {
  return nodes.map((node) => {
    if (node.type === "text") return node.data;
    if (node.type === "tag") return textFromNodes(node.children as DOMNode[]);
    return "";
  }).join(" ");
}

function articleText(nodes: DOMNode[]) {
  return textFromNodes(nodes).replace(/\s+/g, " ").trim();
}

export function articleExcerpt(html: string) {
  const nodes = htmlToDOM(html);
  const paragraph = nodes
    .filter((node) => node.type === "tag" && node.name === "p")
    .map((node) => articleText([node]))
    .find(Boolean);
  const text = paragraph || articleText(nodes);
  if (text.length <= 140) return text;
  const lastSpace = text.lastIndexOf(" ", 139);
  return `${text.slice(0, lastSpace > 100 ? lastSpace : 139)}…`;
}

export function readingMinutes(html: string) {
  const words = articleText(htmlToDOM(html)).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 220));
}
