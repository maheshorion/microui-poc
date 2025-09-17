import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[orderHighlight]',
  standalone: true
})
export class OrderHighlightDirective {
  @Input('orderHighlight') color = 'yellow';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onEnter() {
    (this.el.nativeElement as HTMLElement).style.backgroundColor = this.color;
  }

  @HostListener('mouseleave') onLeave() {
    (this.el.nativeElement as HTMLElement).style.backgroundColor = '';
  }
}
