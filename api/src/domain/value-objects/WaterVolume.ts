export class WaterVolume {
  private readonly _liters: number;

  constructor(liters: number) {
    if (liters < 0) throw new Error('Volume cannot be negative');
    this._liters = Math.round(liters * 100) / 100;
  }

  get liters(): number {
    return this._liters;
  }

  add(volume: WaterVolume): WaterVolume {
    return new WaterVolume(this._liters + volume.liters);
  }

  equals(other: WaterVolume): boolean {
    return this._liters === other.liters;
  }

  toString(): string {
    return `${this._liters} L`;
  }
}
