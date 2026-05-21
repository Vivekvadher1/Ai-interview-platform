const express = require("express");
const cors = require("cors");
require("dotenv").config();
const connectDB = require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");

const interviewRoutes = require("./src/routes/interviewRoutes");

const aiRoutes = require("./src/routes/aiRoutes");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use("/api/auth", authRoutes);

app.use("/api/interviews", interviewRoutes);

app.use("/api/ai", aiRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API Running",
  });
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
