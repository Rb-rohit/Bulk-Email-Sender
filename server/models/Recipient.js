import mongoose from "mongoose";

const recipientSchema = new mongoose.Schema(
  {
    campaignId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Campaign",
    },

    name: String,

    email: {
      type: String,
      required: true,
    },

    company: String,

    status: {
      type: String,
      default: "pending",
    },

    opened: {
      type: Boolean,
      default: false,
    },

    clicked: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Recipient",
  recipientSchema
);