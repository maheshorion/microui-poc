import { TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { RemoteOrderComponent } from './entry.component';
import { DebugElement } from '@angular/core';

describe('RemoteOrderComponent (Jest)', () => {
  let fixture: any;
  let comp: RemoteOrderComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RemoteOrderComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(RemoteOrderComponent);
    comp = fixture.componentInstance;

    // ensure window.parent.postMessage is spy-able
    (window.parent as any).postMessage = jest.fn();

    fixture.detectChanges();
  });

  afterEach(() => {
    // try to clean up any listeners the component added
    try { (comp as any).ngOnDestroy(); } catch {}
    jest.clearAllMocks();
  });

  it('renders full orders list when q is empty', () => {
    comp.q = '';
    fixture.detectChanges();

    const rows: DebugElement[] = fixture.debugElement.queryAll(By.css('tbody tr'));
    const dataRows = rows.filter(r => r.nativeElement.querySelectorAll('td').length === 5);
    expect(dataRows.length).toBe(comp.orders.length);
  });

  it('filters orders by customer name when typing into the filter input', () => {
    const inputDE = fixture.debugElement.query(By.css('input'));
    const inputEl: HTMLInputElement = inputDE.nativeElement;

    inputEl.value = 'bob';
    inputEl.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(comp.q.toLowerCase()).toContain('bob');

    const dataRows = fixture.debugElement.queryAll(By.css('tbody tr'))
      .filter((r: { nativeElement: { querySelectorAll: (arg0: string) => { (): any; new(): any; length: number; }; }; }) => r.nativeElement.querySelectorAll('td').length === 5);
    // Only Bob Martin should match in initial data
    expect(dataRows.length).toBe(1);
    const customerCellText = dataRows[0].nativeElement.querySelectorAll('td')[1].textContent.trim();
    expect(customerCellText).toBe('Bob Martin');
  });

  it('clicking order id posts select-order message to parent with order payload', () => {
    comp.q = '';
    fixture.detectChanges();

    const idAnchor = fixture.debugElement.queryAll(By.css('tbody tr'))
      .find((r: { nativeElement: { querySelectorAll: (arg0: string) => { (): any; new(): any; length: number; }; }; }) => r.nativeElement.querySelectorAll('td').length === 5) // first data row
      ?.query(By.css('td a'));
    expect(idAnchor).toBeDefined();

    idAnchor!.triggerEventHandler('click', null);
    fixture.detectChanges();

    const spy = (window.parent as any).postMessage as jest.Mock;
    expect(spy).toHaveBeenCalled();
    const lastArg = spy.mock.calls[spy.mock.calls.length - 1][0];
    // replace toHaveProperty/toMatchObject with explicit checks
    expect(lastArg.type).toBe('microfrontend:select-order');
    expect(lastArg.payload).toBeDefined();
    expect(lastArg.payload).toEqual(comp.orders[0]);
  });

  it('clicking customer name posts select-customer-by-name message with name payload', () => {
    comp.q = '';
    fixture.detectChanges();

    // find the customer name anchor in the first data row
    const customerAnchor = fixture.debugElement.queryAll(By.css('tbody tr'))
      .find((r: { nativeElement: { querySelectorAll: (arg0: string) => { (): any; new(): any; length: number; }; }; }) => r.nativeElement.querySelectorAll('td').length === 5)
      ?.queryAll(By.css('td a'))?.[1]; // second anchor in the row is customer name
    expect(customerAnchor).toBeDefined();

    customerAnchor!.triggerEventHandler('click', null);
    fixture.detectChanges();

    const spy = (window.parent as any).postMessage as jest.Mock;
    expect(spy).toHaveBeenCalled();
    const lastArg = spy.mock.calls[spy.mock.calls.length - 1][0];
    expect(lastArg.type).toBe('microfrontend:select-customer-by-name');
    expect(lastArg.payload).toBeDefined();
    expect(lastArg.payload.name).toBe(comp.orders[0].customer);
  });

  it('responds to inbound microfrontend:search messages by setting q and filtering', () => {
    const msg = { type: 'microfrontend:search', payload: { q: 'carlos' } };
    window.dispatchEvent(new MessageEvent('message', { data: msg }));
    fixture.detectChanges();

    expect(comp.q).toBe('carlos');

    const dataRows = fixture.debugElement.queryAll(By.css('tbody tr'))
      .filter((r: { nativeElement: { querySelectorAll: (arg0: string) => { (): any; new(): any; length: number; }; }; }) => r.nativeElement.querySelectorAll('td').length === 5);
    // only Carlos Silva should match
    expect(dataRows.length).toBe(1);
    const nameCell = dataRows[0].nativeElement.querySelectorAll('td')[1].textContent.trim();
    expect(nameCell).toBe('Carlos Silva');
  });

});
