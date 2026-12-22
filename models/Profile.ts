
import mongoose, { Schema, models, type Model } from "mongoose";

export interface IProfile {
  userId: mongoose.Types.ObjectId;
  name?: string;
  email?: string;
  phone: string;
  company: string;
  designation: string;
  avatar: string;
  createdAt?: Date;
  updatedAt?: Date;
}

const ProfileSchema = new Schema<IProfile>(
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

const Profile: Model<IProfile> =
  (models.Profile as Model<IProfile>) ||
  mongoose.model<IProfile>("Profile", ProfileSchema);

export default Profile;
