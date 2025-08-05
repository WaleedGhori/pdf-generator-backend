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
  const filename = `${fullName.replace(/\s+/g, "_")}_${Date.now()}.pdf`;

  
  res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
  res.setHeader("Content-Type", "application/pdf");

  doc.pipe(res);

  doc.fontSize(20).text("Property Details", { align: "center" });
  doc.moveDown();
  doc.fontSize(14).text(`Full Name: ${fullName}`);
  doc.text(`Address: ${address}`);
  doc.text(`Date: ${date}`);
  doc.text(`Price: $${price}`);
  doc.end();
};