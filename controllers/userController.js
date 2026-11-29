import User from "../models/User.js";

export const registerUser = async (req, res) => {
  try {
    const { username, email, password } = req.body;
    const exitingUser = await User.findOne({ email }); // Looks for a user who already has this email
    if (exitingUser) {
      return res
        .status(400)
        .json({ message: "A user with that email already exists." });
    }
    res.json({ message: "Email is available" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
