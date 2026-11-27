import { isMongoConfigured } from "@/config/db";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import type { Metadata } from "next";
import { WritingRow } from "@/components/blog/WritingRow";
import { getWriting } from "@/lib/portfolio-content";

export const metadata: Metadata = { title: "Writing · Pankaj Suthar" };
export const dynamic = "force-dynamic";

export default async function WritingPage() {
  const posts = await getWriting().catch((error) => {
    console.error("Could not load the writing archive", error);
    return null;
  });
  const archive = new Map<number, NonNullable<typeof posts>>();
  for (const post of posts ?? []) {
    const year = new Date(post.createdAt).getUTCFullYear();
    const group = archive.get(year) ?? [];
    group.push(post);
    archive.set(year, group);
  }

  return (
    <div className="site-page archive-page">
      <div className="page-intro">
        <h1 className="site-title">Writing</h1>
        <p>Notes on AI, LLM inference, software engineering, and building things on the internet.</p>
      </div>
      {!isMongoConfigured ? <MongoConfigurationNotice /> : archive.size ? (
        <div className="archive-years">
          {Array.from(archive, ([year, group]) => (
            <section key={year} aria-labelledby={`year-${year}`}>
              <h2 id={`year-${year}`}>{year}</h2>
              <ul className="writing-list">{group.map((post) => <WritingRow key={String(post._id)} post={post} />)}</ul>
            </section>
          ))}
        </div>
      ) : <p className="site-empty">{posts ? "No posts yet." : "The writing archive is temporarily unavailable."}</p>}
    </div>
  );
}
