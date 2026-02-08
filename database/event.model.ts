import mongoose, { Schema, Document, Model } from "mongoose";

// Event interface with strong types
export interface IEvent extends Document {
  title: string;
  slug: string;
  description: string;
  overview: string;
  image: string;
  venue: string;
  location: string;
  date: string;
  time: string;
  mode: string;
  audience: string;
  agenda: string[];
  organizer: string;
  tags: string[];
  createdAt: Date;
  updatedAt: Date;
}

const EventSchema: Schema<IEvent> = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    overview: { type: String, required: true, trim: true },
    image: { type: String, required: true, trim: true },
    venue: { type: String, required: true, trim: true },
    location: { type: String, required: true, trim: true },
    date: { type: String, required: true },
    time: { type: String, required: true },
    mode: { type: String, required: true, trim: true },
    audience: { type: String, required: true, trim: true },
    agenda: { type: [String], required: true },
    organizer: { type: String, required: true, trim: true },
    tags: { type: [String], required: true },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Pre-save hook: slug generation, date/time normalization, validation
EventSchema.pre<IEvent>("save", async function () {
  // Generate slug if title changed. Keep URL-friendly and lowercased.
  if (this.isModified("title")) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .replace(/--+/g, "-");
  }

  // Normalize date to ISO YYYY-MM-DD
  if (this.isModified("date")) {
    const parsedDate = new Date(this.date);
    if (isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date format. Must be ISO or parseable.");
    }
    this.date = parsedDate.toISOString().split("T")[0];
  }

  // Normalize time to HH:mm (24h) and accept AM/PM input
  if (this.isModified("time")) {
    const timeRaw = String(this.time).trim();
    const ampm = /^(1[0-2]|0?[1-9]):([0-5][0-9])\s?(AM|PM)$/i;
    const hhmm = /^([0-1]?\d|2[0-3]):([0-5]\d)$/;

    if (ampm.test(timeRaw)) {
      const m = timeRaw.match(ampm)!;
      let hh = parseInt(m[1], 10);
      const mm = m[2];
      const period = m[3].toUpperCase();
      if (period === "PM" && hh !== 12) hh += 12;
      if (period === "AM" && hh === 12) hh = 0;
      this.time = `${String(hh).padStart(2, "0")}:${mm}`;
    } else if (hhmm.test(timeRaw)) {
      const m = timeRaw.match(hhmm)!;
      const hh = parseInt(m[1], 10);
      const mm = m[2];
      this.time = `${String(hh).padStart(2, "0")}:${mm}`;
    } else {
      throw new Error("Invalid time format. Accepts HH:mm (24h) or h:mm AM/PM.");
    }
  }

  // Validate required fields are present and non-empty
  const requiredFields = [
    "title",
    "description",
    "overview",
    "image",
    "venue",
    "location",
    "date",
    "time",
    "mode",
    "audience",
    "agenda",
    "organizer",
    "tags",
  ] as const;

  for (const field of requiredFields) {
    const value = (this as unknown as Record<string, unknown>)[field as string];
    if (
      value === undefined ||
      value === null ||
      (typeof value === "string" && String(value).trim() === "") ||
      (Array.isArray(value) && value.length === 0)
    ) {
      throw new Error(`Field '${String(field)}' is required and cannot be empty.`);
    }
  }
});

// Unique index for slug
EventSchema.index({ slug: 1 }, { unique: true });

export const Event: Model<IEvent> =
  mongoose.models.Event || mongoose.model<IEvent>("Event", EventSchema);
