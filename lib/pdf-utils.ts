import fs from "fs";
import path from "path";
import { PDFParse } from "pdf-parse";

export async function extractPdfText(fileName: string): Promise<string> {
  const filePath = path.join(process.cwd(), "public", "assets", fileName);

  if (!fs.existsSync(filePath)) {
    throw new Error(`PDF file not found at ${filePath}`);
  }

  const dataBuffer = fs.readFileSync(filePath);

  try {
    // Explicitly set worker to resolve resolution issues in Next.js server environment
    const workerPath = path.resolve(process.cwd(), "node_modules/pdfjs-dist/legacy/build/pdf.worker.mjs");
    PDFParse.setWorker(workerPath);

    const parser = new PDFParse({ data: dataBuffer });
    const result = await parser.getText();
    return result.text;
  } catch (error) {
    console.error("Error parsing PDF:", error);
    throw new Error("Failed to extract text from PDF");
  }
}
