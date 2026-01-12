import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { parseCsv } from "./sales/parse";
import { validateRows } from "./sales/validate";
import { aggregateSales } from "./sales/aggregate";
import { ValidationError } from "./sales/types";

function toErrorsCsv(errors: ValidationError[]): string {
  const header = "rowNumber,reason,raw";
  const lines = errors.map((e) => {
    const rawJson = JSON.stringify(e.raw).replaceAll('"', '""');
    // CSVのためにダブルクォートで囲う
    return `${e.rowNumber},"${e.reason.replaceAll('"', '""')}","${rawJson}"`;
  });
  return [header, ...lines].join("\n") + "\n";
}

function main() {
  const csvText = readFileSync("data/sales.csv", "utf-8");
  const rawRows = parseCsv(csvText);

  const { ok, errors } = validateRows(rawRows);
  const report = aggregateSales(ok);

  mkdirSync("dist", { recursive: true });
  writeFileSync("dist/report.json", JSON.stringify(report, null, 2), "utf-8");
  writeFileSync("dist/errors.csv", toErrorsCsv(errors), "utf-8");

  console.log("✅ done");
  console.log(`valid rows: ${ok.length}`);
  console.log(`errors: ${errors.length}`);
  console.log("report -> dist/report.json");
  console.log("errors -> dist/errors.csv");
}

main();