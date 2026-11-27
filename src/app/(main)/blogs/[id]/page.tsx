import Link from "next/link";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import { cache } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isObjectIdOrHexString } from "mongoose";
import BlogContent from "@/components/blog/BlogContent";
import dbConnect, { isMongoConfigured } from "@/config/db";
import Blog, { type BlogDocument, type BlogListItem } from "@/models/blog.model";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ id: string }> };

const getPost = cache(async (id: string) => {
  if (!isMongoConfigured || !isObjectIdOrHexString(id)) return null;
  await dbConnect();
  return Blog.findById(id).lean<BlogDocument>();
});

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await getPost((await params).id);
  return post ? { title: `${post.title} · Pankaj Suthar` } : {};
}

export default async function ArticlePage({ params }: Props) {
  if (!isMongoConfigured) {
    return (
      <div className="site-page article-page">
        <Link className="site-action article-back" href="/blogs">← All posts</Link>
        <h1 className="site-title">Article</h1>
        <MongoConfigurationNotice />
      </div>
    );
  }

  const post = await getPost((await params).id);
  if (!post) notFound();

  const next = await Blog.findOne({
    $or: [
      { createdAt: { $lt: post.createdAt } },
      { createdAt: post.createdAt, _id: { $lt: post._id } },
    ],
  }).sort({ createdAt: -1, _id: -1 }).select("_id title").lean<Pick<BlogListItem, "_id" | "title">>();

  return <BlogContent blog={post} next={next} />;
}
