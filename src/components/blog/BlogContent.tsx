import Link from "next/link";
import parse from "html-react-parser";
import { publicationDate, readingMinutes } from "@/lib/writing";
import type { BlogDocument } from "@/models/blog.model";
import BlogViewCounter from "./BlogViewCounter";

export default function BlogContent({
  blog,
  next,
}: {
  blog: BlogDocument;
  next: Pick<BlogDocument, "_id" | "title"> | null;
}) {
  const date = new Date(blog.createdAt);

  return (
    <article className="site-page article-page">
      <Link className="site-action article-back" href="/blogs"><span aria-hidden="true">←</span> All posts</Link>
      <header className="article-header">
        <h1 className="site-title">{blog.title}</h1>
        <div className="article-meta">
          <time dateTime={date.toISOString()}>{publicationDate.format(date)}</time>
          <span>{readingMinutes(blog.text)} min read</span>
          <BlogViewCounter blogId={String(blog._id)} />
        </div>
      </header>
      <div className="blog-content">{parse(blog.text)}</div>
      {next && (
        <div className="article-next">
          <p>Read next</p>
          <Link href={`/blogs/${next._id}`}>{next.title} <span aria-hidden="true">→</span></Link>
        </div>
      )}
    </article>
  );
}
