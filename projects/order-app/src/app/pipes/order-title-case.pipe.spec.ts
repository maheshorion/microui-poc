import { OrderTitleCasePipe } from './order-title-case.pipe';

describe('OrderTitleCasePipe (Jest)', () => {
  const pipe = new OrderTitleCasePipe();

  it('converts to title case', () => {
    expect(pipe.transform('order item')).toBe('Order Item');
    expect(pipe.transform('ORDER ITEM')).toBe('Order Item');
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null as any)).toBeNull();
  });
});
