import { Sale, SaleRowRaw, ValidationError } from "./types";

function isNonEmpty(v: string | undefined): v is string {
  return typeof v === "string" && v.trim().length > 0;
}

function toNumberStrict(v: string): number | null {
  // "abc" や "" を弾く。 "1.2" はOK。
  if (!isNonEmpty(v)) return null;
  const n = Number(v);
  if (!Number.isFinite(n)) return null;
  return n;
}

export function validateRows(rawRows: SaleRowRaw[]): {
  ok: Sale[];
  errors: ValidationError[];
} {
  const ok: Sale[] = [];
  const errors: ValidationError[] = [];

  rawRows.forEach((raw, idx) => {
    const rowNumber = idx + 2; // ヘッダーが1行目

    const orderId = raw["orderId"];
    const customerId = raw["customerId"];
    const productId = raw["productId"];
    const quantityStr = raw["quantity"];
    const unitPriceStr = raw["unitPrice"];
    const orderedAt = raw["orderedAt"];

    if (!isNonEmpty(orderId)) {
      errors.push({ rowNumber, reason: "orderId is required", raw });
      return;
    }
    if (!isNonEmpty(customerId)) {
      errors.push({ rowNumber, reason: "customerId is required", raw });
      return;
    }
    if (!isNonEmpty(productId)) {
      errors.push({ rowNumber, reason: "productId is required", raw });
      return;
    }
    if (!isNonEmpty(orderedAt)) {
      errors.push({ rowNumber, reason: "orderedAt is required", raw });
      return;
    }
    // orderedAt は YYYY-MM-DD 形式を想定
    if (!/^\d{4}-\d{2}-\d{2}$/.test(orderedAt)) {
        errors.push({ rowNumber, reason: "orderedAt must be YYYY-MM-DD", raw });
        return;
    }

    const quantity = toNumberStrict(quantityStr);
    if (quantity === null || !Number.isInteger(quantity) || quantity <= 0) {
      errors.push({ rowNumber, reason: "quantity must be positive integer", raw });
      return;
    }

    const unitPrice = toNumberStrict(unitPriceStr);
    if (unitPrice === null || unitPrice <= 0) {
      errors.push({ rowNumber, reason: "unitPrice must be positive number", raw });
      return;
    }

    ok.push({
      orderId,
      customerId,
      productId,
      quantity,
      unitPrice,
      orderedAt,
    });
  });

  return { ok, errors };
}