import { TestBed } from '@angular/core/testing';
import { CustomerConfigService } from './customer-config.service';

describe('CustomerConfigService (Jest)', () => {
  let svc: CustomerConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [CustomerConfigService] });
    svc = TestBed.inject(CustomerConfigService);
  });

  afterEach(() => svc.clear());

  it('stores and retrieves a value', () => {
    svc.set('theme', 'dark');
    expect(svc.get('theme')).toBe('dark');
  });

  it('returns fallback when key missing', () => {
    expect(svc.get('missing', 'fallback')).toBe('fallback');
  });

  it('returns undefined when key missing and no fallback', () => {
    expect(svc.get('nope')).toBeUndefined();
  });
});
