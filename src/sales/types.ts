export type SaleRowRaw = Record<string, string>;

export type Sale = {
  orderId: string;
  customerId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
  orderedAt: string; // 今回はISO文字列として扱う（必要ならDate化）
};

export type ValidationError = {
  rowNumber: number;   // CSVの行番号（ヘッダー=1、最初のデータ行=2）
  reason: string;
  raw: SaleRowRaw;
};