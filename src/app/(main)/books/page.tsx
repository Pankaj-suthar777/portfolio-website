import { isMongoConfigured } from "@/config/db";
import MongoConfigurationNotice from "@/components/layout/MongoConfigurationNotice";
import type { Metadata } from "next";
import BookCover from "@/components/books/BookCover";
import { getPortfolioEntries } from "@/lib/portfolio-content";
import { readingLabels, readingStatuses } from "@/lib/portfolio-entry";

export const metadata: Metadata = { title: "Books · Pankaj Suthar" };
export const dynamic = "force-dynamic";

export default async function BooksPage() {
  const entries = await getPortfolioEntries(["book"]).catch((error) => {
    console.error("Could not load books", error);
    return null;
  });

  return (
    <div className="site-page books-page">
      <div className="page-intro">
        <h1 className="site-title">Books</h1>
        <p>A running list of what I’m reading and the ideas I want to remember.</p>
      </div>
      {!isMongoConfigured ? <MongoConfigurationNotice /> : entries?.length ? (
        <div className="book-groups">
          {readingStatuses.map((status) => {
            const group = entries.filter((book) => book.status === status);
            if (!group.length) return null;

            return (
              <section key={status} aria-labelledby={`books-${status}`}>
                <h2 id={`books-${status}`}>{readingLabels[status]}</h2>
                <ul>
                  {group.map((book) => (
                    <li key={String(book._id)} className="book-row">
                      <BookCover src={book.coverUrl} />
                      <div>
                        <h3>{book.title}</h3>
                        <p className="book-author">{book.author}</p>
                        {book.description && <p className="book-note">{book.description}</p>}
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      ) : <p className="site-empty">{entries ? "No books listed yet." : "The reading list is temporarily unavailable."}</p>}
    </div>
  );
}
