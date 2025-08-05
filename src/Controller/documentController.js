const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");

const publicDir = path.join(__dirname, "../../public");
if (!fs.existsSync(publicDir)) {
  fs.mkdirSync(publicDir);
}

exports.generateDocument = (req, res) => {
  const { fullName, address, date, price } = req.body;

  const doc = new PDFDocument();
  const fileName = `${fullName.replace(/\s+/g, "_")}_${Date.now()}.pdf`;
  const filePath = path.join(publicDir, fileName);
  const stream = fs.createWriteStream(filePath);

  doc.pipe(stream);
  doc.fontSize(20).text("Property Details", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Full Name: ${fullName}`);
  doc.text(`Address: ${address}`);
  doc.text(`Date: ${date}`);
  doc.text(`Price: $${price}`);
  doc.end();

  stream.on("finish", () => {
    res.json({ fileUrl: `http://localhost:5000/${fileName}` });
  });

  stream.on("error", (err) => {
    res.status(500).json({ error: "Failed to generate document." });
  });
};