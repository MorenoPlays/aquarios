import { InMemoryWaterSaleRepository } from '../repositories/InMemoryWaterSaleRepository';
import { RegisterSale } from '../../application/use-cases/RegisterSale';
import { GetSalesReport } from '../../application/use-cases/GetSalesReport';

export class Container {
  private static saleRepo = new InMemoryWaterSaleRepository();
  private static registerSale = new RegisterSale(Container.saleRepo);
  private static reportUseCase = new GetSalesReport(Container.saleRepo);

  static getRegisterSale() {
    return Container.registerSale;
  }

  static getSalesReport() {
    return Container.reportUseCase;
  }

  static getRepository() {
    return Container.saleRepo;
  }
}
