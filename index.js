const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");

const documentRoutes = require("./src/routes/documentRoutes");

const app = express();
const PORT = 5000;

const publicDir = path.join(__dirname, "public");
app.use(express.static(publicDir));

app.use(cors());
app.use(bodyParser.json());

app.use("/api", documentRoutes);

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
