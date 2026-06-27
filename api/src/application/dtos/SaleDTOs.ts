export interface RegisterSaleDTO {
  id: string;
  customerName: string;
  liters: number;
  pricePerLiter: number;
  paymentMethod: string;
}

export interface SaleResponseDTO {
  id: string;
  customerName: string;
  volume: number;
  pricePerLiter: number;
  paymentMethod: string;
  status: string;
  saleDate: string;
  totalAmount: number;
}

export interface DailyReportDTO {
  date: string;
  totalSales: number;
  totalLitros: number;
  totalRevenue: number;
  paymentMethods: Record<string, number>;
}
