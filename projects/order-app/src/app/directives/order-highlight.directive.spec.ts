import { ElementRef } from '@angular/core';
import { OrderHighlightDirective } from './order-highlight.directive';

describe('OrderHighlightDirective (unit, no TestBed)', () => {
  it('applies background color on enter and removes on leave', () => {
    const hostEl = document.createElement('div');
    hostEl.setAttribute('data-testid', 'host');
    const elRef = new ElementRef(hostEl);
    const dir = new OrderHighlightDirective(elRef);

    (dir as any).color = 'lightblue';
    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('lightblue');

    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });

  it('defaults to yellow when no color provided', () => {
    const hostEl = document.createElement('div');
    const elRef = new ElementRef(hostEl);
    const dir = new OrderHighlightDirective(elRef);

    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('yellow');

    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });
});
