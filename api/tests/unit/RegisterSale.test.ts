import { RegisterSale } from '../../src/application/use-cases/RegisterSale';
import { WaterSale } from '../../src/domain/entities/WaterSale';
import { PaymentMethod } from '../../src/domain/entities/WaterSale';
import { IWaterSaleRepository } from '../../src/domain/repositories/IWaterSaleRepository';

class FakeRepo implements IWaterSaleRepository {
  private sales: WaterSale[] = [];

  async save(sale: WaterSale): Promise<void> {
    this.sales.push(sale);
  }

  async findById(id: string): Promise<WaterSale | null> {
    return this.sales.find((s) => s.id === id) || null;
  }

  async findAll(): Promise<WaterSale[]> {
    return this.sales;
  }

  async findByStatus(status: 'completed' | 'pending' | 'cancelled'): Promise<WaterSale[]> {
    return this.sales.filter((s) => s.status === status);
  }

  async findByPaymentMethod(method: PaymentMethod): Promise<WaterSale[]> {
    return this.sales.filter((s) => s.paymentMethod === method);
  }

  async findByDateRange(start: Date, end: Date): Promise<WaterSale[]> {
    return this.sales.filter((s) => {
      const d = new Date(s.saleDate);
      return d >= start && d <= end;
    });
  }

  async getTotalLitrosSold(): Promise<number> {
    return this.sales.reduce((sum, s) => sum + s.volume.liters, 0);
  }

  async getTotalRevenue(): Promise<number> {
    return this.sales.reduce((sum, s) => sum + s.totalAmount, 0);
  }
}

describe('RegisterSale', () => {
  it('should register a new sale', async () => {
    const repo = new FakeRepo();
    const useCase = new RegisterSale(repo);

    const sale = await useCase.execute({
      id: '1',
      customerName: 'Maria',
      liters: 50,
      pricePerLiter: 2,
      paymentMethod: PaymentMethod.CASH,
    });

    expect(sale.customerName).toBe('Maria');
    expect(sale.totalAmount).toBe(100);
  });

  it('should throw if sale already exists', async () => {
    const repo = new FakeRepo();
    const useCase = new RegisterSale(repo);

    await useCase.execute({
      id: '1',
      customerName: 'Maria',
      liters: 50,
      pricePerLiter: 2,
      paymentMethod: PaymentMethod.CASH,
    });

    await expect(
      useCase.execute({
        id: '1',
        customerName: 'Maria',
        liters: 30,
        pricePerLiter: 2,
        paymentMethod: PaymentMethod.CARD,
      })
    ).rejects.toThrow('Sale with this ID already exists');
  });
});
