import mongoose, { Schema, models } from "mongoose";

const CustomerSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: String,

    company: String,

    industry: String,

    status: {
      type: String,
      enum: [
        "Lead",
        "Qualified",
        "Proposal",
        "Negotiation",
        "Won",
        "Lost",
      ],
      default: "Lead",
    },

    budget: Number,

    notes: String,

    leadScore: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Customer ||
  mongoose.model("Customer", CustomerSchema);