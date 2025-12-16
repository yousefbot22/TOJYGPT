import PDFDocument from "pdfkit";
import Chat from "./models/Chat.js";

export async function exportPDF(userId, res) {
  const chats = await Chat.find({ userId });

  const doc = new PDFDocument();
  res.setHeader("Content-Type", "application/pdf");
  doc.pipe(res);

  chats.forEach(c => {
    doc.text(`${c.role.toUpperCase()}: ${c.text}\n\n`);
  });

  doc.end();
}
