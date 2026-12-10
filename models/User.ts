import mongoose, { Schema, Model, models } from "mongoose";

export interface IUser {
  name: string;
  email: string;
  password: string;
  role: "sales" | "customer" | "admin";
  customerId?: mongoose.Types.ObjectId | null;
  isActive: boolean;
  avatar: string;
}

const UserSchema = new Schema<IUser>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: {
      type: String,
      required: true,
    },
    role: {
      type: String,
      enum: ["sales", "customer", "admin"],
      default: "customer",
    },
    customerId: {
      type: Schema.Types.ObjectId,
      ref: "Customer",
      default: null,
    },
    isActive: {
      type: Boolean,
      default: true,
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

const User: Model<IUser> =
  (models.User as Model<IUser>) ||
  mongoose.model<IUser>("User", UserSchema);

export default User;