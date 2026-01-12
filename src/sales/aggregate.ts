import { Sale } from "./types";

export type Report = {
    totalRevenue: number;
    revenueByProduct: Record<string, number>;
    topCustomer: { customerId: string; revenue: number } | null;
  
    revenueByDate: Record<string, number>;
    revenueByDateAndProduct: Record<string, Record<string, number>>;
  };

  export function aggregateSales(sales: Sale[]): Report {
    let totalRevenue = 0;
    const revenueByProduct: Record<string, number> = {};
    const revenueByCustomer: Record<string, number> = {};
  
    const revenueByDate: Record<string, number> = {};
    const revenueByDateAndProduct: Record<string, Record<string, number>> = {};
  
    for (const s of sales) {
      const revenue = s.quantity * s.unitPrice;
      totalRevenue += revenue;
  
      revenueByProduct[s.productId] = (revenueByProduct[s.productId] ?? 0) + revenue;
      revenueByCustomer[s.customerId] = (revenueByCustomer[s.customerId] ?? 0) + revenue;
  
      const dateKey = s.orderedAt.slice(0, 10); // "YYYY-MM-DD" を想定
      revenueByDate[dateKey] = (revenueByDate[dateKey] ?? 0) + revenue;
  
      revenueByDateAndProduct[dateKey] ??= {};
      revenueByDateAndProduct[dateKey][s.productId] =
        (revenueByDateAndProduct[dateKey][s.productId] ?? 0) + revenue;
    }
  
    let topCustomer: { customerId: string; revenue: number } | null = null;
    for (const [customerId, revenue] of Object.entries(revenueByCustomer)) {
      if (topCustomer === null || revenue > topCustomer.revenue) {
        topCustomer = { customerId, revenue };
      }
    }
  
    return {
      totalRevenue,
      revenueByProduct,
      topCustomer,
      revenueByDate,
      revenueByDateAndProduct,
    };
  }