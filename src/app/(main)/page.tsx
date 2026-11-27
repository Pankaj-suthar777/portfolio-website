import { isMongoConfigured } from "@/config/db";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import Link from "next/link";
import { getWriting } from "@/lib/portfolio-content";
import { WritingRow } from "@/components/blog/WritingRow";

export const dynamic = "force-dynamic";

export default async function Home() {
  const posts = await getWriting({ limit: 3, withExcerpt: true }).catch((error) => {
    console.error("Could not load recent writing", error);
    return null;
  });

  return (
    <div className="site-page home-page">
      <div className="page-intro home-intro">
        <h1 className="site-title">Hey, I’m Pankaj.</h1>
        <p>I’m 21 and a software engineer at NanoThread. I write about AI, LLM inference, and building software.</p>
        <p>I tend to pull on a question until it turns into a side project.</p>
      </div>

      <section aria-labelledby="latest-writing">
        <div className="section-heading">
          <h2 id="latest-writing">Latest writing</h2>
          <Link className="site-action" href="/blogs">All posts <span aria-hidden="true">→</span></Link>
        </div>
        {!isMongoConfigured ? <MongoConfigurationNotice /> : posts?.length ? (
          <ul className="writing-list writing-list-featured">
            {posts.map((post) => <WritingRow key={String(post._id)} post={post} featured />)}
          </ul>
        ) : (
          <p className="site-empty">{posts ? "No posts yet." : "Recent writing is temporarily unavailable."}</p>
        )}
      </section>
    </div>
  );
}
