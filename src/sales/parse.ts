import { SaleRowRaw } from "./types";

export function parseCsv(text: string): SaleRowRaw[] {
  const lines = text.split(/\r?\n/).filter((l) => l.trim() !== "");
  if (lines.length === 0) return [];

  const header = lines[0].split(",").map((s) => s.trim());
  const rows: SaleRowRaw[] = [];

  for (let i = 1; i < lines.length; i++) {
    const cols = lines[i].split(",").map((s) => s.trim());
    const row: SaleRowRaw = {};
    for (let j = 0; j < header.length; j++) {
      row[header[j]] = cols[j] ?? "";
    }
    rows.push(row);
  }
  return rows;
}