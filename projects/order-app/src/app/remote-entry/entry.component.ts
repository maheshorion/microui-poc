// projects/order-app/src/app/remote-entry/entry.component.ts
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

type Order = { id: number; customer: string; total: number; status: 'new' | 'processing' | 'shipped' | 'cancelled'; date: string };

@Component({
  selector: 'order-remote-entry',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding:16px; font-family: Arial, Helvetica, sans-serif;">
      <div style="margin:12px 0;">
        <label>
          Filter customer:
          <input (input)="q = $any($event.target).value" placeholder="customer name" />
        </label>
      </div>

      <div class="table-wrap">
        <table class="grid">
          <thead>
            <tr><th>Order ID</th><th>Customer</th><th>Date</th><th>Total</th><th>Status</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let o of filteredOrders()">
              <td><a (click)="selectOrder(o)" style="cursor:pointer">{{ o.id }}</a></td>
              <td><a (click)="selectCustomerName(o.customer)" style="cursor:pointer">{{ o.customer }}</a></td>
              <td>{{ o.date }}</td>
              <td>{{ o.total | number:'1.2-2' }}</td>
              <td><span class="badge" [class]="o.status">{{ o.status }}</span></td>
            </tr>
            <tr *ngIf="filteredOrders().length === 0">
              <td colspan="5" style="text-align:center; color:#777">No orders</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      .table-wrap { overflow:auto; max-width:100%; }
      .grid { border-collapse: collapse; width: 100%; min-width: 700px; }
      .grid th, .grid td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      .grid th { background: #f7f7f7; font-weight: 700; }
      input { padding:6px; margin-left:8px; }
      .badge { padding:4px 8px; border-radius: 4px; color: white; font-weight:600; }
      .new { background: #2d7aee; }
      .processing { background: #f0ad4e; }
      .shipped { background: #28a745; }
      .cancelled { background: #dc3545; }
      a { color: #2a66cc; text-decoration: underline; }
    `,
  ],
})
export class RemoteOrderComponent implements OnDestroy {
  q = '';
  orders: Order[] = [
    { id: 101, customer: 'Alice Johnson', total: 129.99, status: 'new', date: '2025-08-25' },
    { id: 102, customer: 'Bob Martin', total: 49.49, status: 'processing', date: '2025-08-24' },
    { id: 103, customer: 'Carlos Silva', total: 259.0, status: 'shipped', date: '2025-08-20' },
    { id: 104, customer: 'Diana Ross', total: 14.99, status: 'cancelled', date: '2025-08-26' },
    { id: 105, customer: 'Eve Adams', total: 79.5, status: 'processing', date: '2025-08-23' },
  ];

  private boundHandler = (ev: MessageEvent) => this.onMessage(ev);

  constructor() {
    window.addEventListener('message', this.boundHandler);
    window.parent?.postMessage?.({ type: 'microfrontend:ready', payload: { name: 'order' } }, '*');
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.boundHandler);
  }

  filteredOrders(): Order[] {
    const q = (this.q || '').toLowerCase().trim();
    if (!q) return this.orders;
    return this.orders.filter((o) => o.customer.toLowerCase().includes(q) || String(o.id).includes(q));
  }

  selectOrder(o: Order) {
    window.parent?.postMessage?.({ type: 'microfrontend:select-order', payload: o }, '*');
  }

  selectCustomerName(name: string) {
    // tell container that user clicked the customer name (container will set selected customer and notify other remotes)
    window.parent?.postMessage?.({ type: 'microfrontend:select-customer-by-name', payload: { name } }, '*');
  }

  private onMessage(ev: MessageEvent) {
    const data = ev?.data;
    if (!data || typeof data !== 'object') return;
    const t = data.type || '';
    if (t === 'microfrontend:search') {
      const q = (data.payload?.q || '').toString();
      this.q = q;
    } else if (t === 'microfrontend:highlight-customer' && data.payload?.name) {
      this.q = data.payload.name;
    } else if (t === 'microfrontend:reset') {
      this.q = '';
    }
  }
}
