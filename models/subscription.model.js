import mongoose, { Schema } from "mongoose";

const subscriptionSchema = new Schema(
  {
    subscriber: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    channel: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      enum: ["Video", "Tweet"],
      required: true,
    },
  },
  { timestamps: true },
);

subscriptionSchema.index(
  {
    subscriber: 1,
    channel: 1,
    type: 1,
  },
  {
    unique: true,
  },
);

subscriptionSchema.index({ channel: 1, type: 1 });
//simple put all the object into same line in closer soo counting will be easy like "A->channle1","B-Channle-1"

export const Subscription = mongoose.model("Subscription", subscriptionSchema);
