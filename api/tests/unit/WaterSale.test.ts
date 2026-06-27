import { WaterSale } from '../../src/domain/entities/WaterSale';
import { PaymentMethod } from '../../src/domain/entities/WaterSale';

describe('WaterSale', () => {
  it('should create a sale with correct totalAmount', () => {
    const sale = WaterSale.create({
      id: '1',
      customerName: 'Maria',
      liters: 50,
      pricePerLiter: 2,
      paymentMethod: PaymentMethod.CASH,
    });
    expect(sale.totalAmount).toBe(100);
  });

  it('should default status to completed', () => {
    const sale = WaterSale.create({
      id: '2',
      customerName: 'João',
      liters: 30,
      pricePerLiter: 1.5,
      paymentMethod: PaymentMethod.CARD,
    });
    expect(sale.status).toBe('completed');
  });

  it('should default date to now', () => {
    const sale = WaterSale.create({
      id: '3',
      customerName: 'Ana',
      liters: 20,
      pricePerLiter: 3,
      paymentMethod: PaymentMethod.TRANSFER,
    });
    expect(sale.saleDate).toBeInstanceOf(Date);
  });

  it('should convert to JSON', () => {
    const sale = WaterSale.create({
      id: '4',
      customerName: 'Pedro',
      liters: 25,
      pricePerLiter: 2.5,
      paymentMethod: PaymentMethod.CASH,
    });
    const json = sale.toJSON();
    expect(json.customerName).toBe('Pedro');
    expect(json.volume).toBe(25);
    expect(json.totalAmount).toBe(62.5);
  });
});
