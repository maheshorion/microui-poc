// projects/customer-app/src/app/remote-entry/entry.component.spec.ts
import { TestBed } from '@angular/core/testing';
import { RemoteEntryComponent } from './entry.component';

describe('RemoteEntryComponent (microfrontend UI)', () => {
  let fixture: any;
  let component: RemoteEntryComponent;
  let postSpy: jest.SpyInstance;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      // standalone component must be imported
      imports: [RemoteEntryComponent],
    }).compileComponents();

    // spy parent.postMessage so we can assert events sent out
    postSpy = jest.spyOn(window.parent, 'postMessage' as any).mockImplementation(() => {});

    fixture = TestBed.createComponent(RemoteEntryComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    postSpy.mockRestore();
    if (fixture) {
      fixture.destroy();
    }
  });

  it('creates the component and renders the table with initial rows', () => {
    expect(component).toBeTruthy();

    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const rows = el.querySelectorAll('tbody tr');
    expect(rows.length).toBeGreaterThanOrEqual(5);
    expect(rows[0].textContent).toContain('Alice Johnson');
  });

  it('filters customers when typing into the input', () => {
    const el = fixture.nativeElement as HTMLElement;
    const input = el.querySelector('input') as HTMLInputElement;
    expect(input).toBeTruthy();

    input.value = 'bob';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    const rows = el.querySelectorAll('tbody tr');
    const visibleRows = Array.from(rows).filter(r => (r.querySelectorAll('td').length > 0));
    expect(visibleRows.length).toBeGreaterThanOrEqual(1);
    expect(visibleRows[0].textContent).toContain('Bob Martin');
  });

  it('responds to message events and updates filter (microfrontend:search)', () => {
    component.q = '';
    fixture.detectChanges();

    const msg = new MessageEvent('message', {
      data: { type: 'microfrontend:search', payload: { q: 'carlos' } },
    });
    window.dispatchEvent(msg);
    fixture.detectChanges();

    expect(component.q).toBe('carlos');

    const el = fixture.nativeElement as HTMLElement;
    const rows = el.querySelectorAll('tbody tr');
    const visibleRows = Array.from(rows).filter(r => (r.querySelectorAll('td').length > 0));
    expect(visibleRows.length).toBeGreaterThanOrEqual(1);
    expect(visibleRows[0].textContent).toContain('Carlos Silva');
  });

  it('clicking a row sends a postMessage to parent with selected customer', () => {
    fixture.detectChanges();
    const el = fixture.nativeElement as HTMLElement;
    const firstRow = el.querySelector('tbody tr') as HTMLElement;
    expect(firstRow).toBeTruthy();

    // Clear prior calls to make assertion easier (the constructor may have posted 'microfrontend:ready')
    postSpy.mockClear();

    // click the first row
    firstRow.click();
    fixture.detectChanges();

    // should have called postMessage at least once
    expect(postSpy).toHaveBeenCalled();

    // find the relevant call that has the select-customer type
    const allCalls = postSpy.mock.calls.map((c: any[]) => c[0]);
    const selectCall = allCalls.find((arg: any) => arg && arg.type === 'microfrontend:select-customer');

    expect(selectCall).toBeDefined();
    expect(selectCall.payload).toBeDefined();
    expect(typeof selectCall.payload.id).toBe('number');
  });

  it('reset message clears the filter', () => {
    component.q = 'alice';
    fixture.detectChanges();

    const msg = new MessageEvent('message', { data: { type: 'microfrontend:reset' } });
    window.dispatchEvent(msg);
    fixture.detectChanges();

    expect(component.q).toBe('');
  });
});
