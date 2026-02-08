import mongoose, { Schema, Document, Model, Types } from "mongoose";
import { Event } from "./event.model";

// Booking interface with strong types
export interface IBooking extends Document {
  eventId: Types.ObjectId;
  email: string;
  createdAt: Date;
  updatedAt: Date;
}

const BookingSchema: Schema<IBooking> = new Schema(
  {
    eventId: { type: Schema.Types.ObjectId, ref: "Event", required: true, index: true },
    email: { type: String, required: true, trim: true },
  },
  {
    timestamps: true,
    strict: true,
  }
);

// Pre-save hook: validate eventId and email
BookingSchema.pre<IBooking>("save", async function () {
  // Ensure referenced Event exists
  const eventExists = await Event.exists({ _id: this.eventId });
  if (!eventExists) {
    throw new Error("Referenced eventId does not exist.");
  }

  // Validate email format strictly
  const emailRegex = /^[\w.-]+@[\w.-]+\.[A-Za-z]{2,}$/;
  if (!emailRegex.test(String(this.email).trim())) {
    throw new Error("Invalid email format.");
  }
});

export const Booking: Model<IBooking> =
  mongoose.models.Booking || mongoose.model<IBooking>("Booking", BookingSchema);
