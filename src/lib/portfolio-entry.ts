import { z } from "zod";

export const entryTypes = ["book", "work", "learning", "project"] as const;
export const readingStatuses = ["reading", "finished", "wishlist"] as const;

export const readingLabels = {
  reading: "Currently reading",
  finished: "Finished",
  wishlist: "Reading wishlist",
} satisfies Record<(typeof readingStatuses)[number], string>;

const title = z.string().trim().min(1, "Enter a title").max(150);
const note = z.string().trim().max(4000);
const summary = note.min(1, "Enter a description");
const httpUrl = z.string().trim().max(2048).url().regex(/^https?:\/\//i, "Use an HTTP or HTTPS URL");
const optionalUrl = z.union([httpUrl, z.literal("")]).optional();

export const portfolioEntrySchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("book"),
    title,
    author: z.string().trim().min(1, "Enter the author").max(150),
    status: z.enum(readingStatuses),
    description: note.optional(),
    coverUrl: optionalUrl,
  }),
  z.object({
    type: z.literal("work"),
    title,
    description: summary,
    context: z.string().trim().max(200).optional(),
    url: optionalUrl,
  }),
  z.object({
    type: z.literal("learning"),
    title,
    description: summary,
    url: optionalUrl,
  }),
  z.object({
    type: z.literal("project"),
    title,
    description: summary,
    url: optionalUrl,
  }),
]);

export type EntryType = (typeof entryTypes)[number];
export type PortfolioEntry = z.infer<typeof portfolioEntrySchema>;
export type PortfolioEntryDocument = PortfolioEntry & {
  _id: string;
  createdAt: Date;
  updatedAt: Date;
};
