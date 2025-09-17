import { Component, Input } from '@angular/core';
import { CustomerAvatarStub } from "../../../test-helpers/stubs";

@Component({
  selector: 'customer-card',
  template: `
    <div class="customer-card">
      <customer-avatar [src]="customer?.avatar"></customer-avatar>
      <div class="customer-name">{{ customer?.name }}</div>
    </div>
  `,
  imports: [CustomerAvatarStub]
})
export class CustomerCardComponent {
  @Input() customer: any;
}
