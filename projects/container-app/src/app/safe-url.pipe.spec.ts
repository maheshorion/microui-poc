import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { SafeUrlPipe } from './safe-url.pipe';

describe('SafeUrlPipe (Jest)', () => {
  let pipe: SafeUrlPipe;
  let sanitizer: DomSanitizer;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [SafeUrlPipe]
    });

    sanitizer = TestBed.inject(DomSanitizer);
    pipe = new SafeUrlPipe(sanitizer);
  });

  it('transforms a normal url into a SafeResourceUrl without throwing', () => {
    const safe = pipe.transform('http://localhost:4201');
    expect(safe).toBeDefined();
  });

  it('handles empty input and returns a safe url', () => {
    const safe = pipe.transform('');
    expect(safe).toBeDefined();
  });
});
