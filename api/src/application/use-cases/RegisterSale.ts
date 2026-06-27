import { WaterSale } from '../../domain/entities/WaterSale';
import { PaymentMethod } from '../../domain/entities/WaterSale';
import { IWaterSaleRepository } from '../../domain/repositories/IWaterSaleRepository';

export class RegisterSale {
  constructor(private readonly repo: IWaterSaleRepository) {}

  async execute(dto: {
    id: string;
    customerName: string;
    liters: number;
    pricePerLiter: number;
    paymentMethod: PaymentMethod;
  }): Promise<WaterSale> {
    const existing = await this.repo.findById(dto.id);
    if (existing) throw new Error('Sale with this ID already exists');

    const sale = WaterSale.create({
      id: dto.id,
      customerName: dto.customerName,
      liters: dto.liters,
      pricePerLiter: dto.pricePerLiter,
      paymentMethod: dto.paymentMethod,
    });

    await this.repo.save(sale);
    return sale;
  }
}
