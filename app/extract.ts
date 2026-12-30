import type { Progress } from "./upload";
export async function extract(file: File, step: Progress) {
  if (!/\.(txt|pdf)$/i.test(file.name)) throw Error("Use a PDF or TXT file.");
  if (file.size > 10000000) throw Error("Choose a document under 10 MB.");
  if (file.name.toLowerCase().endsWith(".txt")) {
    const content = (await file.text()).slice(0, 60000);
    await step(65);
    return content;
  }
  const pdf = await import("pdfjs-dist");
  pdf.GlobalWorkerOptions.workerSrc = "/pdf.worker.min.mjs";
  const task = pdf.getDocument({
    data: await file.arrayBuffer(),
    isEvalSupported: false,
  } as any);
  const doc = await task.promise;
  let result = "";
  try {
    for (let n = 1; n <= Math.min(20, doc.numPages); n++) {
      await step(Math.floor(30 + (60 * (n - 1)) / Math.min(20, doc.numPages)));
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      result +=
        content.items.map((a) => ("str" in a ? a.str : "")).join(" ") + "\n";
    }
  } finally {
    await task.destroy();
  }
  if (!result.trim())
    throw Error("This file has no selectable text. Paste the wording instead.");
  return result.slice(0, 60000);
}
