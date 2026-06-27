import { WaterVolume } from '../../src/domain/value-objects/WaterVolume';

describe('WaterVolume', () => {
  it('should create a volume', () => {
    const volume = new WaterVolume(50);
    expect(volume.liters).toBe(50);
  });

  it('should round to 2 decimal places', () => {
    const volume = new WaterVolume(50.555);
    expect(volume.liters).toBe(50.56);
  });

  it('should throw error for negative volume', () => {
    expect(() => new WaterVolume(-10)).toThrow('Volume cannot be negative');
  });

  it('should add two volumes', () => {
    const v1 = new WaterVolume(10);
    const v2 = new WaterVolume(20);
    const result = v1.add(v2);
    expect(result.liters).toBe(30);
  });

  it('should compare volumes', () => {
    const v1 = new WaterVolume(50);
    const v2 = new WaterVolume(50);
    const v3 = new WaterVolume(100);
    expect(v1.equals(v2)).toBe(true);
    expect(v1.equals(v3)).toBe(false);
  });
});
