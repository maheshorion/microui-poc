import { CustomerTitleCasePipe } from './customer-title-case.pipe';

describe('CustomerTitleCasePipe (Jest)', () => {
  const pipe = new CustomerTitleCasePipe();

  it('converts to title case', () => {
    expect(pipe.transform('alice johnson')).toBe('Alice Johnson');
    expect(pipe.transform('ALICE JOHNSON')).toBe('Alice Johnson');
    expect(pipe.transform('')).toBe('');
    expect(pipe.transform(null as any)).toBeNull();
  });
});
