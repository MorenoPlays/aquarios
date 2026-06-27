export class WaterMonitorService {
  static calculateDailyVolume(sales: any[]): number {
    return sales.reduce((sum, sale) => sum + sale.volume.liters, 0);
  }

  static calculateDailyRevenue(sales: any[]): number {
    return sales.reduce((sum, sale) => sum + sale.totalAmount, 0);
  }

  static filterToday(sales: any[]): any[] {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const tomorrow = new Date(today);
    tomorrow.setDate(tomorrow.getDate() + 1);
    return sales.filter((sale) => {
      const saleDate = new Date(sale.saleDate);
      return saleDate >= today && saleDate < tomorrow;
    });
  }

  static getTopCustomers(sales: any[], limit = 5): { name: string; totalLiters: number }[] {
    const customerMap = new Map<string, number>();
    sales.forEach((sale) => {
      const current = customerMap.get(sale.customerName) || 0;
      customerMap.set(sale.customerName, current + sale.volume.liters);
    });
    return Array.from(customerMap.entries())
      .map(([name, totalLiters]) => ({ name, totalLiters }))
      .sort((a, b) => b.totalLiters - a.totalLiters)
      .slice(0, limit);
  }
}
