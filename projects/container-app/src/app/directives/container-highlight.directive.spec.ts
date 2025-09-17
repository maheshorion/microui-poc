import { ElementRef } from '@angular/core';
import { ContainerHighlightDirective } from './container-highlight.directive';

describe('ContainerHighlightDirective (unit, no TestBed)', () => {
  it('applies background color on enter and removes on leave', () => {
    const hostEl = document.createElement('div');
    const elRef = new ElementRef(hostEl);
    const dir = new ContainerHighlightDirective(elRef);

    (dir as any).color = 'lightcoral';
    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('lightcoral');

    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });

  it('defaults to yellow when no color provided', () => {
    const hostEl = document.createElement('div');
    const elRef = new ElementRef(hostEl);
    const dir = new ContainerHighlightDirective(elRef);

    (dir as any).onEnter?.();
    expect(hostEl.style.backgroundColor).toBe('yellow');

    (dir as any).onLeave?.();
    expect(hostEl.style.backgroundColor).toBe('');
  });
});
