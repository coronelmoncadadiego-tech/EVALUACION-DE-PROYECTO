const cleanText = (value) =>
  value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "");

const escapePdf = (value) =>
  cleanText(value).replace(/\\/g, "\\\\").replace(/\(/g, "\\(").replace(/\)/g, "\\)");

export function createGuidePdf(title, paragraphs = []) {
  const contentLines = [
    "PATRIMONIO DANCISTICO · CUCUTA Y LOS PATIOS",
    "",
    title,
    "",
    ...paragraphs.flatMap((paragraph) => {
      const words = cleanText(paragraph).split(/\s+/);
      const lines = [];
      let line = "";
      words.forEach((word) => {
        if (`${line} ${word}`.trim().length > 82) {
          lines.push(line);
          line = word;
        } else {
          line = `${line} ${word}`.trim();
        }
      });
      if (line) lines.push(line);
      return [...lines, ""];
    }),
    "Recurso educativo abierto · Licencia CC BY-SA 4.0",
    "Material de demostracion. Adapte la actividad a su comunidad.",
  ].slice(0, 48);

  const textCommands = contentLines
    .map((line, index) => `1 0 0 1 54 ${748 - index * 14} Tm (${escapePdf(line)}) Tj`)
    .join("\n");
  const stream = `BT\n/F1 10 Tf\n${textCommands}\nET`;
  const objects = [
    "<< /Type /Catalog /Pages 2 0 R >>",
    "<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
    "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Resources << /Font << /F1 4 0 R >> >> /Contents 5 0 R >>",
    "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
    `<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`,
  ];
  let document = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(document.length);
    document += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefOffset = document.length;
  document += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    document += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  document += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;
  return new Blob([document], { type: "application/pdf" });
}

export function downloadPdf(title, paragraphs) {
  const url = URL.createObjectURL(createGuidePdf(title, paragraphs));
  const link = document.createElement("a");
  link.href = url;
  link.download = `${cleanText(title).toLowerCase().replace(/[^a-z0-9]+/g, "-")}.pdf`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
