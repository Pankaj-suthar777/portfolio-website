import dbConnect, { isMongoConfigured } from "@/config/db";
import Blog, { type BlogListItem } from "@/models/blog.model";
import PortfolioEntryModel from "@/models/portfolio-entry.model";
import type { EntryType, PortfolioEntryDocument } from "@/lib/portfolio-entry";

export async function getWriting({ limit, withExcerpt }: { limit?: number; withExcerpt?: boolean } = {}) {
  if (!isMongoConfigured) return [];
  await dbConnect();
  const query = Blog.find({})
    .select(withExcerpt ? "_id title createdAt text" : "_id title createdAt")
    .sort({ createdAt: -1, _id: -1 });
  if (limit) query.limit(limit);
  return query.lean<(BlogListItem & { text?: string })[]>();
}

export async function getPortfolioEntries<T extends EntryType>(types: T[]) {
  if (!isMongoConfigured) return [];
  await dbConnect();
  return PortfolioEntryModel.find({ type: { $in: types } })
    .sort({ createdAt: -1, _id: -1 })
    .lean<Extract<PortfolioEntryDocument, { type: T }>[]>();
}
