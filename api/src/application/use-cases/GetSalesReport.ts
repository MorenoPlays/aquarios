import { IWaterSaleRepository } from '../../domain/repositories/IWaterSaleRepository';
import { WaterMonitorService } from '../../domain/services/WaterMonitorService';

export class GetSalesReport {
  constructor(private readonly repo: IWaterSaleRepository) {}

  async execute() {
    const sales = await this.repo.findAll();

    const todaySales = WaterMonitorService.filterToday(sales);
    const totalLitros = WaterMonitorService.calculateDailyVolume(todaySales);
    const totalRevenue = WaterMonitorService.calculateDailyRevenue(todaySales);
    const topCustomers = WaterMonitorService.getTopCustomers(todaySales, 5);
    const paymentMethods: Record<string, number> = {};
    todaySales.forEach((sale) => {
      paymentMethods[sale.paymentMethod] = (paymentMethods[sale.paymentMethod] || 0) + sale.totalAmount;
    });

    return {
      date: new Date().toISOString().split('T')[0],
      totalSales: todaySales.length,
      totalLitros,
      totalRevenue,
      paymentMethods,
      topCustomers,
    };
  }
}
