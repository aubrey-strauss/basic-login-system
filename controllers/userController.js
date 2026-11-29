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
    const user = await User.create({ username, email, password });
    const userData = user.toObject();
    delete userData.password;
    res.status(201).json(userData);
  } catch (err) {
    if (err.name === "ValidationError") {
      return res.status(400).json({ message: err.message });
    }
    res.status(500).json({ message: err.message });
  }
};

export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }
    const correctPassword = await user.isCorrectPassword(password);
    if (!correctPassword) {
      return res.status(400).json({ message: "Incorrect email or password." });
    }
    res.json({ message: "User found" });
    res.json({ message: "Password correct" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
