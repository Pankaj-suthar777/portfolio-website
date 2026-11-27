import { NextRequest, NextResponse } from "next/server";
import PublicJournal from "@/models/publicJournal.model";
import connectDB, { isMongoConfigured, missingMongoResponse } from "@/config/db";

export async function POST(request: NextRequest) {
  if (!isMongoConfigured) return missingMongoResponse();
  try {
    await connectDB();
    const body = await request.json();
    const { title, text } = body;

    if (!title || !text) {
      return NextResponse.json(
        { message: "Title and text are required" },
        { status: 400 }
      );
    }

    const newJournal = new PublicJournal({ title, text });
    const savedJournal = await newJournal.save();

    return NextResponse.json(
      { message: "Public journal created successfully", journal: savedJournal },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating public journal:", error);
    return NextResponse.json(
      { message: "Error creating public journal", error: (error as Error).message },
      { status: 500 }
    );
  }
}

export async function GET() {
  if (!isMongoConfigured) return missingMongoResponse();
  try {
    await connectDB();
    const journals = await PublicJournal.find({}).sort({ createdAt: -1 });
    return NextResponse.json({ journals }, { status: 200 });
  } catch (error) {
    console.error("Error fetching public journals:", error);
    return NextResponse.json(
      { message: "Error fetching public journals", error: (error as Error).message },
      { status: 500 }
    );
  }
}
