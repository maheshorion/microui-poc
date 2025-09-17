import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CustomerCardComponent } from './customer-card.component';
import { CustomerAvatarStub } from '../../../test-helpers/stubs';

describe('CustomerCardComponent', () => {
  let fixture: ComponentFixture<CustomerCardComponent>;
  let comp: CustomerCardComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [CustomerCardComponent, CustomerAvatarStub]
    }).compileComponents();

    fixture = TestBed.createComponent(CustomerCardComponent);
    comp = fixture.componentInstance;
  });

  it('renders customer name and avatar stub', () => {
    comp.customer = { id: 'c1', name: 'Alice', avatar: '/img/a.png' };
    fixture.detectChanges();

    const host = fixture.nativeElement;
    expect(host.querySelector('.customer-name').textContent).toContain('Alice');
    expect(host.querySelector('customer-avatar')).toBeTruthy();
  });
});
