import { ElementRef } from '@angular/core';
import { CustomerHighlightDirective } from './customer-highlight.directive';

describe('CustomerHighlightDirective (unit, no TestBed)', () => {
  it('applies background color on enter and removes on leave', () => {
    // create a host element just like Angular would
    const hostEl = document.createElement('div');
    hostEl.setAttribute('data-testid', 'host');
    // create ElementRef and instantiate directive directly
    const elRef = new ElementRef(hostEl);
    const dir = new CustomerHighlightDirective(elRef);

    // set color input and simulate mouseenter
    (dir as any).color = 'lightgreen';

    // call the same methods that HostListener would call
    // (they are instance methods in the directive)
    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('lightgreen');

    // simulate mouseleave
    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });

  it('uses default color when none provided', () => {
    const hostEl = document.createElement('div');
    const elRef = new ElementRef(hostEl);
    const dir = new CustomerHighlightDirective(elRef);

    // default color is 'yellow' per implementation
    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('yellow');

    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });
});
