import mongoose from "mongoose";
import bcrypt from "bcrypt";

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
// runs this code automatically right before any user is saved
userSchema.pre("save", async function () {
  // skips hashing if the password didn't change, so an already-hashed password never gets hashed twice
  if (!this.isModified("password")) return;
});
// swaps the plain password for its hash.
// The 10 is the salt rounds, which sets how slow (and hard to crack) the hash is.
this.password = await bcrypt.hash(this.password, 10);

userSchema.methods.isCorrectPassword = async function (password) {
  return bcrypt.compare(password, this.password);
};
const User = mongoose.model("User", userSchema);

export default User;
