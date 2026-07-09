import mongoose, { Schema, models } from "mongoose";

const ConversationSchema = new Schema(
  {
    customerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },

    sender: {
      type: String,
      enum: ["customer", "sales"],
      required: true,
    },

    message: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

export default models.Conversation ||
  mongoose.model("Conversation", ConversationSchema);