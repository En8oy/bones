import { mix, onColor } from '@/lib/color';

describe('color utils', () => {
  it('mixes toward a target color', () => {
    expect(mix('#000000', '#FFFFFF', 0.5)).toBe('#808080');
  });

  it('picks readable text on light and dark backgrounds', () => {
    expect(onColor('#FFFFFF')).toBe('#111111');
    expect(onColor('#1E1E1E')).toBe('#FFFFFF');
  });
});
