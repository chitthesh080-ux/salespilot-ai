import mongoose, { Schema, models } from "mongoose";

const ProfileSchema = new Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      unique: true,
    },

    name: String,

    email: String,

    phone: {
      type: String,
      default: "",
    },

    company: {
      type: String,
      default: "SalesPilot AI",
    },

    designation: {
      type: String,
      default: "Sales Executive",
    },

    avatar: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

export default models.Profile ||
  mongoose.model("Profile", ProfileSchema);