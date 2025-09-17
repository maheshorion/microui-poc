import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ElementRef } from '@angular/core';
import { IframeRemoteComponent } from '../iframe-remote.component';

describe('IframeRemoteComponent (Jest)', () => {
  let fixture: any;
  let comp: IframeRemoteComponent;
  const originalFetch = (global as any).fetch;

  beforeEach(async () => {
    // mock fetch to avoid network calls and simulate OK response
    (global as any).fetch = jest.fn().mockResolvedValue({ ok: true });

    await TestBed.configureTestingModule({
      imports: [IframeRemoteComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(IframeRemoteComponent);
    comp = fixture.componentInstance;
  });

  afterEach(() => {
    // restore global.fetch
    (global as any).fetch = originalFetch;
    try { (comp as any).ngOnDestroy?.(); } catch {}
    jest.clearAllMocks();
  });

  it('sets safeUrl and loading state for known remotes and registers frame in map on load', () => {
    comp.remote = 'customer';
    fixture.detectChanges();

    const iframeDE = fixture.debugElement.query(By.css('iframe'));
    expect(iframeDE).toBeDefined();

    // attach the ViewChild to the native element
    comp.frameEl = new ElementRef<HTMLIFrameElement>(iframeDE.nativeElement);

    // simulate load
    comp.onLoad();
    fixture.detectChanges();

    expect(comp.loading()).toBe(false);
    expect(comp.ready()).toBe(true);

    const map = (window as any).__mf_iframe_map || {};
    expect(map['customer']).toBeDefined();
    expect(map['customer']).toBe(iframeDE.nativeElement);
  });

  it('retry() triggers setupUrl and does not throw; reload attempted', async () => {
    comp.remote = 'order';
    fixture.detectChanges();

    // wire frameEl and stub contentWindow and its location.reload to avoid jsdom navigation error
    const iframeDE = fixture.debugElement.query(By.css('iframe'));
    const nativeIframe = iframeDE.nativeElement as HTMLIFrameElement;
    comp.frameEl = new ElementRef<HTMLIFrameElement>(nativeIframe);

    const fakeCW = {
      postMessage: jest.fn(),
      location: { reload: jest.fn() }
    };

    try {
      Object.defineProperty(nativeIframe, 'contentWindow', {
        configurable: true,
        value: fakeCW
      });
    } catch (e) {
      (nativeIframe as any).contentWindow = fakeCW;
    }

    // set initial states
    comp.error.set(true);
    comp.loading.set(false);

    // call retry which triggers setupUrl and a setTimeout that calls reload
    comp.retry();

    // wait for the retry timeout
    await new Promise((r) => setTimeout(r, 350));

    // fetch is mocked to ok, so error should be cleared
    expect(comp.error()).toBe(false);

    // confirm the reload attempt happened (indicates retry path executed)
    expect(fakeCW.location.reload).toHaveBeenCalled();
  });

  it('onLoad attempts to postMessage to iframe contentWindow (no throw)', () => {
    comp.remote = 'customer';
    fixture.detectChanges();

    const iframeDE = fixture.debugElement.query(By.css('iframe'));
    const nativeIframe = iframeDE.nativeElement as HTMLIFrameElement;

    const fakeCW = { postMessage: jest.fn() };
    try {
      Object.defineProperty(nativeIframe, 'contentWindow', {
        configurable: true,
        value: fakeCW
      });
    } catch (e) {
      (nativeIframe as any).contentWindow = fakeCW;
    }

    comp.frameEl = new ElementRef<HTMLIFrameElement>(nativeIframe);

    expect(() => comp.onLoad()).not.toThrow();
    expect(fakeCW.postMessage).toHaveBeenCalled();
  });
});
