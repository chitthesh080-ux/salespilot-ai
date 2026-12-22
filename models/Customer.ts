import mongoose, { Schema, Model, Document } from "mongoose";
export interface ICustomer extends Document {
  userId?: mongoose.Types.ObjectId | null;
  name: string;
  email: string;
  phone: string;
  company: string;
  industry: string;
  status:
    | "Lead"
    | "Qualified"
    | "Proposal"
    | "Negotiation"
    | "Won"
    | "Lost";
  budget: number;
  notes: string;
  leadScore: number;

  createdAt: Date;
  updatedAt: Date;
}

const CustomerSchema = new Schema<ICustomer>(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    phone: {
      type: String,
      default: "",
    },

    company: {
      type: String,
      default: "",
    },

    industry: {
      type: String,
      default: "",
    },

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

    budget: {
      type: Number,
      default: 0,
    },

    notes: {
      type: String,
      default: "",
    },

    leadScore: {
      type: Number,
      default: 50,
    },
  },
  {
    timestamps: true,
  }
);

const Customer: Model<ICustomer> =
  (mongoose.models.Customer as Model<ICustomer>) ||
  mongoose.model<ICustomer>("Customer", CustomerSchema);

export default Customer;