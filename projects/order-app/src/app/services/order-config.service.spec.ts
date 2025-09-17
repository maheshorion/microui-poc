import { TestBed } from '@angular/core/testing';
import { OrderConfigService } from './order-config.service';

describe('OrderConfigService (Jest)', () => {
  let svc: OrderConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [OrderConfigService] });
    svc = TestBed.inject(OrderConfigService);
  });

  afterEach(() => svc.clear());

  it('stores and retrieves a value', () => {
    svc.set('mode', 'test');
    expect(svc.get('mode')).toBe('test');
  });

  it('returns fallback when key missing', () => {
    expect(svc.get('missing', 'fallback')).toBe('fallback');
  });

  it('returns undefined when key missing and no fallback', () => {
    expect(svc.get('nope')).toBeUndefined();
  });
});
