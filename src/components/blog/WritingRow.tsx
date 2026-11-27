import Link from "next/link";
import { archiveDate, articleExcerpt, publicationDate } from "@/lib/writing";
import type { BlogListItem } from "@/models/blog.model";

export function WritingRow({
  post,
  featured = false,
}: {
  post: BlogListItem & { text?: string };
  featured?: boolean;
}) {
  const date = new Date(post.createdAt);
  const excerpt = featured && post.text ? articleExcerpt(post.text) : "";

  return (
    <li>
      <Link className="writing-row" href={`/blogs/${post._id}`}>
        <time dateTime={date.toISOString()}>{(featured ? publicationDate : archiveDate).format(date)}</time>
        <div>
          {featured ? <h3>{post.title}</h3> : <span>{post.title}</span>}
          {excerpt && <p>{excerpt}</p>}
        </div>
      </Link>
    </li>
  );
}
