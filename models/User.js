import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
      match: [/.+@.+\..+/, "Must be a valid email address"],
    },
  },
  { timestamp: true },
);

const User = mongoose.model("User", userSchema);

export default User;
