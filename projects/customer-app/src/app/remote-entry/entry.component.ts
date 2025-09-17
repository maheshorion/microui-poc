// projects/customer-app/src/app/remote-entry/entry.component.ts
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

type Customer = { id: number; name: string; email: string; phone?: string; company?: string };

@Component({
  selector: 'customer-remote-entry',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div style="padding:16px; font-family: Arial, Helvetica, sans-serif;">
      <div style="margin:12px 0;">
        <label>
          Filter:
          <input (input)="q = $any($event.target).value" placeholder="search name or email" />
        </label>
      </div>

      <div class="table-wrap">
        <table class="grid" role="grid" aria-label="Customers">
          <thead>
            <tr><th>ID</th><th>Name</th><th>Email</th><th>Phone</th><th>Company</th></tr>
          </thead>
          <tbody>
            <tr *ngFor="let c of filteredCustomers()" (click)="select(c)" style="cursor:pointer">
              <td>{{ c.id }}</td>
              <td>{{ c.name }}</td>
              <td>{{ c.email }}</td>
              <td>{{ c.phone }}</td>
              <td>{{ c.company }}</td>
            </tr>
            <tr *ngIf="filteredCustomers().length === 0">
              <td colspan="5" style="text-align:center; color:#777">No records</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  `,
  styles: [
    `
      .table-wrap { overflow:auto; max-width:100%; }
      .grid { border-collapse: collapse; width: 100%; min-width: 600px; }
      .grid th, .grid td { border: 1px solid #ddd; padding: 8px; text-align: left; }
      .grid th { background: #f7f7f7; font-weight: 700; }
      input { padding:6px; margin-left:8px; }
      tr:hover { background:#f0f8ff; }
    `,
  ],
})
export class RemoteEntryComponent implements OnDestroy {
  q = '';
  customers: Customer[] = [
    { id: 1, name: 'Alice Johnson', email: 'alice@example.com', phone: '555-0100', company: 'Acme' },
    { id: 2, name: 'Bob Martin', email: 'bob@example.com', phone: '555-0101', company: 'BetaCorp' },
    { id: 3, name: 'Carlos Silva', email: 'carlos@example.com', phone: '555-0102', company: 'Gamma LLC' },
    { id: 4, name: 'Diana Ross', email: 'diana@example.com', phone: '555-0103', company: 'Delta' },
    { id: 5, name: 'Eve Adams', email: 'eve@example.com', phone: '555-0104', company: 'Epsilon' },
  ];

  private boundHandler = (ev: MessageEvent) => this.onMessage(ev);

  constructor() {
    window.addEventListener('message', this.boundHandler);
    // announce readiness so container can send initial data if it wants
    window.parent?.postMessage?.({ type: 'microfrontend:ready', payload: { name: 'customer' } }, '*');
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.boundHandler);
  }

  filteredCustomers(): Customer[] {
    const q = (this.q || '').toLowerCase().trim();
    if (!q) return this.customers;
    return this.customers.filter(
      (c) => c.name.toLowerCase().includes(q) || c.email.toLowerCase().includes(q) || (c.company && c.company.toLowerCase().includes(q))
    );
  }

  select(c: Customer) {
    window.parent?.postMessage?.({ type: 'microfrontend:select-customer', payload: c }, '*');
  }

  private onMessage(ev: MessageEvent) {
    const data = ev?.data;
    if (!data || typeof data !== 'object') return;
    const t = data.type || '';
    if (t === 'microfrontend:search') {
      const q = (data.payload?.q || '').toString();
      this.q = q;
    } else if (t === 'microfrontend:highlight-customer' && data.payload?.name) {
      // optional: locate customer by name and scroll/highlight
      const name = data.payload.name.toString().toLowerCase();
      this.q = name; // simple approach: set q and let filtered view highlight it
    } else if (t === 'microfrontend:reset') {
      this.q = '';
    }
  }
}
