import { Model, model, models, Schema } from "mongoose";
import { entryTypes, readingStatuses, type PortfolioEntryDocument } from "@/lib/portfolio-entry";

const entrySchema = new Schema(
  {
    type: { type: String, enum: entryTypes, required: true },
    title: { type: String, required: true },
    description: String,
    author: String,
    status: { type: String, enum: readingStatuses },
    coverUrl: String,
    context: String,
    url: String,
  },
  { collection: "portfolioentries", timestamps: true },
);

export default (models.PortfolioEntry ??
  model("PortfolioEntry", entrySchema)) as Model<PortfolioEntryDocument>;
