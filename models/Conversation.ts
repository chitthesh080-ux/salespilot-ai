
import mongoose, { Schema, models, type Model } from "mongoose";

export interface IConversation {
  customerId: mongoose.Types.ObjectId;
  sender: "customer" | "sales";
  message: string;
  read: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

const ConversationSchema = new Schema<IConversation>(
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

    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

ConversationSchema.index({
  customerId: 1,
  createdAt: -1,
});

ConversationSchema.index({
  sender: 1,
  read: 1,
});

const Conversation: Model<IConversation> =
  (models.Conversation as Model<IConversation>) ||
  mongoose.model<IConversation>("Conversation", ConversationSchema);

export default Conversation;
