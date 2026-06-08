const express = require("express");
const cors = require("cors");

require("dotenv").config();

const connectDB = require("./src/config/db");

const authRoutes = require("./src/routes/authRoutes");
const interviewRoutes = require("./src/routes/interviewRoutes");
const answerRoutes = require("./src/routes/answerRoutes");
const analyticsRoutes = require("./src/routes/analyticsRoutes");
const questionRoutes = require("./src/routes/questionRoutes");
const codeExecutionRoutes = require("./src/routes/codeExecutionRoutes");
const codingRoutes = require("./src/routes/codingRoutes");
const practiceRoutes = require("./src/routes/practiceRoutes");

const adminRoutes = require("./src/routes/adminRoutes");

const { errorHandler, notFound } = require("./src/middleware/errorMiddleware");

const app = express();

connectDB();

app.use(cors());

app.use(express.json());

app.use(
  express.urlencoded({
    extended: true,
  }),
);

app.use("/api/admin", adminRoutes);

app.use("/api/auth", authRoutes);

app.use("/api/interviews", interviewRoutes);

app.use("/api/answers", answerRoutes);

app.use("/api/analytics", analyticsRoutes);

app.use("/api/questions", questionRoutes);

app.use("/api/code", codeExecutionRoutes);

app.use("/api/coding", codingRoutes);

app.use("/api/practice", practiceRoutes);

app.get("/", (req, res) => {
  res.json({
    message: "API Running",
  });
});

app.use(notFound);

app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
