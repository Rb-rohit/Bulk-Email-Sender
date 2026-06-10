import mongoose from "mongoose";

const campaignSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    fromName: String,

    fromEmail: String,

    subject: String,

    body: String,

    recipients: [
      {
        name: String,
        email: String,
        company: String,
      },
    ],

    totalRecipients: {
      type: Number,
      default: 0,
    },

    delivered: {
      type: Number,
      default: 0,
    },

    opens: {
      type: Number,
      default: 0,
    },

    clicks: {
      type: Number,
      default: 0,
    },

    bounces: {
      type: Number,
      default: 0,
    },

    status: {
      type: String,
      default: "draft",
    },
  },
  {
    timestamps: true,
  }
);

export default mongoose.model(
  "Campaign",
  campaignSchema
);