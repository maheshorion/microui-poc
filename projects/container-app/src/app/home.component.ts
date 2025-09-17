
import { Component, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IframeRemoteComponent } from './iframe-remote.component';

type Customer = { id: number; name: string; email: string; phone?: string; company?: string };
type Order = { id: number; customer: string | Customer; total: number; status: string; date: string };

@Component({
  selector: 'container-home',
  standalone: true,
  imports: [CommonModule, FormsModule, IframeRemoteComponent],
  template: `
    <div class="layout">
      <aside class="left-nav">
        <h3>Container App</h3>

        <nav>
          <button (click)="selectLeft('customer')" [class.active]="leftRemote === 'customer'">👤 Customer</button>
          <button (click)="selectLeft('order')" [class.active]="leftRemote === 'order'">📦 Order</button>
        </nav>

        <div class="controls">
          <label>
            <input type="checkbox" [(ngModel)]="showBoth" /> Show both side-by-side
          </label>
          <div><button (click)="reset()">Reset</button></div>
        </div>
      </aside>

      <main class="main-area">
        <div class="top-controls">
          <input placeholder="Global search (customers & orders)" (input)="onGlobalSearch($any($event.target).value)" />
        </div>

        <div class="remotes-row">
          <section class="remote-card">
            <header><strong>Order (remote)</strong></header>
            <div class="remote-body">
              <app-iframe-remote [remote]="rightRemote"></app-iframe-remote>
            </div>
          </section>

          <section class="remote-card" *ngIf="showBoth">
            <header><strong>Customer (remote)</strong></header>
            <div class="remote-body">
              <app-iframe-remote [remote]="leftRemote"></app-iframe-remote>
            </div>
          </section>
        </div>

        <div class="details">
          <div class="detail-card">
            <h4>Selected customer</h4>
            <ng-container *ngIf="selectedCustomer; else noneC">
              <p><strong>ID:</strong> {{ selectedCustomer.id }}</p>
              <p><strong>Name:</strong> {{ selectedCustomer.name }}</p>
              <p><strong>Email:</strong> {{ selectedCustomer.email }}</p>
              <p><strong>Phone:</strong> {{ selectedCustomer.phone || '-' }}</p>
              <p><strong>Company:</strong> {{ selectedCustomer.company || '-' }}</p>
            </ng-container>
            <ng-template #noneC><p>No customer selected</p></ng-template>
          </div>

          <div class="detail-card">
            <h4>Selected order</h4>
            <ng-container *ngIf="selectedOrder; else noneO">
              <p><strong>Order ID:</strong> {{ selectedOrder.id }}</p>
              <p><strong>Customer:</strong> {{ orderCustomerName() }}</p>
              <p><strong>Date:</strong> {{ selectedOrder.date }}</p>
              <p><strong>Total:</strong> {{ selectedOrder.total | number:'1.2-2' }}</p>
              <p><strong>Status:</strong> {{ selectedOrder.status }}</p>
            </ng-container>
            <ng-template #noneO><p>No order selected</p></ng-template>
          </div>
        </div>
      </main>
    </div>
  `,
  styles: [
    `
      :host { display:block; height:100%; }

     
      .layout {
        display: flex;
        gap: 24px;
        min-height: calc(100vh - 56px); 
        padding-top: 16px;
        background: #f5f7fa;
        box-sizing: border-box;
      }

      
      .left-nav {
        position: fixed;
        left: 0;
        top: 56px; 
        bottom: 0;
        width: 220px;
        padding: 22px 18px;
        background: linear-gradient(#0f66d0, #0d57b8);
        color: #fff;
        box-sizing: border-box;
        z-index: 10;
      }
      .left-nav h3 {
        margin: 0 0 18px 0;
        font-size: 18px;
      }
      .left-nav nav {
        margin-bottom: 20px;
      }
      .left-nav nav button {
        display: block;
        margin: 8px 0;
        width: 100%;
        padding: 10px;
        border-radius: 8px;
        border: none;
        text-align: left;
        background: rgba(255,255,255,0.04);
        color: white;
      }
      .left-nav nav button.active { background: rgba(255,255,255,0.12); }
      .controls { margin-top: 20px; color: white; font-size: 14px; }
      .controls input { margin-right: 8px; vertical-align: middle; }

      
      .main-area {
        margin-left: 220px; 
        flex: 1;
        padding: 12px 28px 32px 28px;
        box-sizing: border-box;
        overflow: auto;
        min-height: calc(100vh - 56px);
      }

      .top-controls { margin: 6px 0 18px 0; display:flex; justify-content:flex-start; }
      .top-controls input {
        width: 640px;
        max-width: calc(100% - 40px);
        padding: 10px 12px;
        border-radius: 8px;
        border: 1px solid #e2e6ea;
        box-shadow: 0 1px 0 rgba(0,0,0,0.02) inset;
        background: #fff;
      }

      
      .remotes-row {
        display: flex;
        gap: 20px;
        align-items: flex-start;
        flex-wrap: nowrap;
      }
      .remote-card {
        flex: 1 1 0;
        min-width: 360px;
        background: #fff;
        border-radius: 8px;
        box-shadow: 0 8px 18px rgba(0,0,0,0.06);
        display: flex;
        flex-direction: column;
        overflow: hidden;
        height: 360px; 
      }
      .remote-card header {
        padding: 12px 16px;
        border-bottom: 1px solid #f0f2f4;
        background: #fafafa;
        font-weight: 700;
      }
      .remote-body {
        flex: 1 1 auto;
        min-height: 0; 
        overflow: hidden;
        display: block;
      }

      /* iframe inside remote-body stretches to occupy card */
      .remote-body iframe {
        width: 100%;
        height: 100%;
        border: 0;
        display: block;
      }

      /* details row */
      .details {
        margin-top: 22px;
        display: flex;
        gap: 20px;
        flex-wrap: wrap;
      }
      .detail-card {
        background: white;
        padding: 18px;
        border-radius: 8px;
        width: 320px;
        box-shadow: 0 6px 16px rgba(0,0,0,0.06);
      }

      /* responsive adjustments */
      @media (max-width: 1100px) {
        .remotes-row { flex-direction: column; }
        .main-area { margin-left: 220px; padding: 12px; }
        .remote-card { width: 100%; height: 420px; }
      }

      @media (max-width: 700px) {
        .left-nav { width: 180px; }
        .main-area { margin-left: 180px; padding: 8px; }
        .top-controls input { width: 100%; }
      }
    `,
  ],
})
export class HomeComponent implements OnDestroy {
  showBoth = true;
  leftRemote: 'customer' | 'order' = 'customer';
  rightRemote: 'customer' | 'order' = 'order';

  selectedCustomer: Customer | null = null;
  selectedOrder: Order | null = null;

  private boundHandler = (ev: MessageEvent) => this.onMessage(ev);

  constructor() {
    window.addEventListener('message', this.boundHandler);
  }

  ngOnDestroy(): void {
    window.removeEventListener('message', this.boundHandler);
  }

  selectLeft(remote: 'customer' | 'order') {
    this.leftRemote = remote;
  }

  reset() {
    this.selectedCustomer = null;
    this.selectedOrder = null;
    this.broadcast({ type: 'microfrontend:reset' });
  }

  onGlobalSearch(q: string) {
    
    this.broadcast({ type: 'microfrontend:search', payload: { q } });
  }

  private broadcast(msg: any) {
    try {
      const map = (window as any).__mf_iframe_map || {};
      for (const key of Object.keys(map || {})) {
        const el = map[key] as HTMLIFrameElement;
        try {
          el?.contentWindow?.postMessage(msg, '*');
        } catch {}
      }
    } catch {}
  }

  private sendTo(remote: string, msg: any) {
    try {
      const map = (window as any).__mf_iframe_map || {};
      const el = (map || {})[remote] as HTMLIFrameElement | undefined;
      if (el) el.contentWindow?.postMessage(msg, '*');
    } catch {}
  }

  private onMessage(ev: MessageEvent) {
    const data = ev?.data;
    if (!data || typeof data !== 'object') return;
    const t = (data.type || '').toString();

    if (t === 'microfrontend:select-customer' && data.payload) {
      this.selectedCustomer = data.payload as Customer;
      this.sendTo('order', { type: 'microfrontend:highlight-customer', payload: { name: this.selectedCustomer.name } });
    } else if (t === 'microfrontend:select-order' && data.payload) {
      this.selectedOrder = data.payload as Order;
      const ord = data.payload as Order;
      if (ord.customer) {
        if (typeof ord.customer === 'string') {
          this.selectedCustomer = { id: 0, name: ord.customer, email: '', phone: '', company: '' };
        } else {
          this.selectedCustomer = ord.customer;
        }
      }
      const name = typeof ord.customer === 'string' ? ord.customer : ord.customer?.name;
      if (name) this.sendTo('customer', { type: 'microfrontend:highlight-customer', payload: { name } });
    }
  }

  orderCustomerName(): string {
    if (!this.selectedOrder) return '';
    const c = this.selectedOrder.customer;
    if (!c) return '';
    if (typeof c === 'string') return c;
    return (c as Customer).name ?? '';
  }
}
