import express from "express";
import "dotenv/config";
import connectDB from "./config/db.js";
import userRoutes from "./routes/userRoutes.js";

const app = express();

const PORT = process.env.PORT || 3001;

app.use(express.json());
app.use("/api/users", userRoutes);

app.get("/", (req, res) => res.send("Basic login API is running"));
connectDB();
app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
