import express from "express";
import "dotenv/config";

const app = express();

const PORT = process.env.port || 3001;

app.use(express.json());

app.get("/", (req, res) => res.send("Basic login API is running"));

app.listen(PORT, () =>
  console.log(`Server running on http://localhost:${PORT}`),
);
