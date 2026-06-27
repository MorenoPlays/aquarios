import { WaterSale } from '../entities/WaterSale';
import { SaleStatus, PaymentMethod } from '../entities/WaterSale';

export interface IWaterSaleRepository {
  save(sale: WaterSale): Promise<void>;
  findById(id: string): Promise<WaterSale | null>;
  findAll(): Promise<WaterSale[]>;
  findByStatus(status: SaleStatus): Promise<WaterSale[]>;
  findByPaymentMethod(method: PaymentMethod): Promise<WaterSale[]>;
  findByDateRange(start: Date, end: Date): Promise<WaterSale[]>;
  getTotalLitrosSold(): Promise<number>;
  getTotalRevenue(): Promise<number>;
}
