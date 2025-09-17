import { TestBed } from '@angular/core/testing';
import { ContainerConfigService } from './container-config.service';

describe('ContainerConfigService (Jest)', () => {
  let svc: ContainerConfigService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [ContainerConfigService] });
    svc = TestBed.inject(ContainerConfigService);
  });

  afterEach(() => svc.clear());

  it('stores and retrieves a value', () => {
    svc.set('env', 'dev');
    expect(svc.get('env')).toBe('dev');
  });

  it('returns fallback when key missing', () => {
    expect(svc.get('missing', 'fallback')).toBe('fallback');
  });

  it('returns undefined when key missing and no fallback', () => {
    expect(svc.get('nope')).toBeUndefined();
  });
});
