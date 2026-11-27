import { isMongoConfigured } from "@/config/db";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import type { Metadata } from "next";
import { getPortfolioEntries } from "@/lib/portfolio-content";
import type { PortfolioEntry } from "@/lib/portfolio-entry";
import { publicationDate } from "@/lib/writing";

export const metadata: Metadata = { title: "Now · Pankaj Suthar" };
export const dynamic = "force-dynamic";

const defaultWork: PortfolioEntry = {
  type: "work",
  title: "Work at NanoThread",
  description: "I build and maintain web products at NanoThread. My work spans frontend, backend, and the day-to-day work of keeping software running reliably.",
};
const defaultLearning: PortfolioEntry = {
  type: "learning",
  title: "Learning",
  description: "I’m learning LLM inference engineering and how to run AI systems in production. Right now I’m interested in what batching and caching do to latency, throughput, and memory.",
};
const defaultProjects: PortfolioEntry[] = [
  { type: "project", title: "Retro Widgets", description: "A small Android app for retro-style home-screen widgets." },
  { type: "project", title: "This site", description: "I’m building a place to write about the things I learn along the way." },
];

export default async function NowPage() {
  const entries = await getPortfolioEntries(["work", "learning", "project"]).catch((error) => {
    console.error("Could not load the Now page", error);
    return null;
  });
  const work = entries?.filter((entry) => entry.type === "work");
  const learning = entries?.filter((entry) => entry.type === "learning");
  const projects = entries?.filter((entry) => entry.type === "project");
  const updates = entries?.length
    ? new Date(Math.max(...entries.map((entry) => new Date(entry.updatedAt).getTime())))
    : new Date("2026-11-27");

  return (
    <div className="site-page narrow-page now-page">
      <div className="page-intro now-heading">
        <h1 className="site-title">Now</h1>
        <p>Last updated <time dateTime={updates.toISOString()}>{publicationDate.format(updates)}</time></p>
      </div>
      {!isMongoConfigured && <MongoConfigurationNotice />}
      {entries === null && <p className="site-empty" role="status">Recent updates are temporarily unavailable.</p>}
      <div className="now-sections">
        {(work?.length ? work : [defaultWork]).map((entry) => <NowSection key={"_id" in entry ? String(entry._id) : entry.title} entry={entry} />)}
        {(learning?.length ? learning : [defaultLearning]).map((entry) => <NowSection key={"_id" in entry ? String(entry._id) : entry.title} entry={entry} />)}
        <section>
          <h2>Building independently</h2>
          <ul>
            {(projects?.length ? projects : defaultProjects).map((entry) => (
              <li key={"_id" in entry ? String(entry._id) : entry.title}>
                <h3><EntryTitle entry={entry} /></h3>
                <p>{entry.description}</p>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  );
}

function NowSection({ entry }: { entry: PortfolioEntry }) {
  return (
    <section>
      <h2><EntryTitle entry={entry} /></h2>
      {entry.type === "work" && entry.context && <p className="entry-context">{entry.context}</p>}
      <p>{entry.description}</p>
    </section>
  );
}

function EntryTitle({ entry }: { entry: PortfolioEntry }) {
  return "url" in entry && entry.url ? <a href={entry.url}>{entry.title}</a> : entry.title;
}
