import { WaterSale } from '../../domain/entities/WaterSale';
import { SaleStatus, PaymentMethod } from '../../domain/entities/WaterSale';

export class InMemoryWaterSaleRepository {
  private sales: Map<string, WaterSale> = new Map();

  async save(sale: WaterSale): Promise<void> {
    this.sales.set(sale.id, sale);
  }

  async findById(id: string): Promise<WaterSale | null> {
    return this.sales.get(id) || null;
  }

  async findAll(): Promise<WaterSale[]> {
    return Array.from(this.sales.values());
  }

  async findByStatus(status: SaleStatus): Promise<WaterSale[]> {
    return Array.from(this.sales.values()).filter((s) => s.status === status);
  }

  async findByPaymentMethod(method: PaymentMethod): Promise<WaterSale[]> {
    return Array.from(this.sales.values()).filter((s) => s.paymentMethod === method);
  }

  async findByDateRange(start: Date, end: Date): Promise<WaterSale[]> {
    return Array.from(this.sales.values()).filter((sale) => {
      const d = new Date(sale.saleDate);
      return d >= start && d <= end;
    });
  }

  async getTotalLitrosSold(): Promise<number> {
    return this.findAll().then((sales) =>
      sales.reduce((sum, sale) => sum + sale.volume.liters, 0)
    );
  }

  async getTotalRevenue(): Promise<number> {
    return this.findAll().then((sales) =>
      sales.reduce((sum, sale) => sum + sale.totalAmount, 0)
    );
  }
}
