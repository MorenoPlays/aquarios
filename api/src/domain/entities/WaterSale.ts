import { WaterVolume } from '../value-objects/WaterVolume';

export enum SaleStatus {
  COMPLETED = 'completed',
  PENDING = 'pending',
  CANCELLED = 'cancelled',
}

export enum PaymentMethod {
  CASH = 'cash',
  CARD = 'card',
  TRANSFER = 'transfer',
}

export interface WaterSaleProps {
  id: string;
  customerName: string;
  volume: WaterVolume;
  pricePerLiter: number;
  paymentMethod: PaymentMethod;
  status: SaleStatus;
  saleDate: Date;
}

export class WaterSale {
  readonly id: string;
  readonly customerName: string;
  readonly volume: WaterVolume;
  readonly pricePerLiter: number;
  readonly paymentMethod: PaymentMethod;
  readonly status: SaleStatus;
  readonly saleDate: Date;
  readonly totalAmount: number;

  constructor(props: WaterSaleProps) {
    this.id = props.id;
    this.customerName = props.customerName;
    this.volume = props.volume;
    this.pricePerLiter = props.pricePerLiter;
    this.paymentMethod = props.paymentMethod;
    this.status = props.status;
    this.saleDate = props.saleDate;
    this.totalAmount = Math.round(this.volume.liters * this.pricePerLiter * 100) / 100;
  }

  static create(data: {
    id: string;
    customerName: string;
    liters: number;
    pricePerLiter: number;
    paymentMethod: PaymentMethod;
    status?: SaleStatus;
    saleDate?: Date;
  }): WaterSale {
    return new WaterSale({
      id: data.id,
      customerName: data.customerName,
      volume: new WaterVolume(data.liters),
      pricePerLiter: data.pricePerLiter,
      paymentMethod: data.paymentMethod,
      status: data.status ?? SaleStatus.COMPLETED,
      saleDate: data.saleDate ?? new Date(),
    });
  }

  toJSON() {
    return {
      id: this.id,
      customerName: this.customerName,
      volume: this.volume.liters,
      pricePerLiter: this.pricePerLiter,
      paymentMethod: this.paymentMethod,
      status: this.status,
      saleDate: this.saleDate.toISOString(),
      totalAmount: this.totalAmount,
    };
  }
}
