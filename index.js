const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const documentRoutes = require("./src/routes/documentRoutes");

const app = express();

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

app.use(cors({
  origin: "*", 
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
}));

app.use(bodyParser.json());

app.use("/api", documentRoutes);

module.exports = app; 
