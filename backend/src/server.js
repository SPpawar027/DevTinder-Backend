// This file configures Express, injects global middlewares (security, parsing, CORS),
//  and sets up base route layers. Keeping this separate from index.js allows you to test
//  your routes cleanly using tools like supertest.

require("dotenv").config();
const express = require("express");
const helmet = require("helmet");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const authRouter = require("./routes/authRoutes.js");
const connectionRouter = require("./routes/connectionRoutes.js");

const app = express();

app.use(cookieParser());

app.use(helmet());

app.use(express.json());

app.use(cors());
app.use("/", authRouter);
app.use("/connection", connectionRouter);
app.use("/health", (req, res) => {
  console.log("Health route accessed");
  res.send("Healthy!");
});

module.exports = app;
