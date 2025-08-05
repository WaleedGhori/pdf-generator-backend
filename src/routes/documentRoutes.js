const express = require("express");
const router = express.Router();
const documentController = require("../Controller/documentController");

router.post("/generate-document", documentController.generateDocument);

module.exports = router;