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

    // New field for unread messages
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Helpful indexes for faster queries
ConversationSchema.index({
  customerId: 1,
  createdAt: -1,
});

ConversationSchema.index({
  sender: 1,
  read: 1,
});

export default models.Conversation ||
  mongoose.model("Conversation", ConversationSchema);