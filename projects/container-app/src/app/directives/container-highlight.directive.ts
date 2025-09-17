import { Directive, ElementRef, HostListener, Input } from '@angular/core';

@Directive({
  selector: '[containerHighlight]',
  standalone: true
})
export class ContainerHighlightDirective {
  @Input('containerHighlight') color = 'yellow';

  constructor(private el: ElementRef) {}

  @HostListener('mouseenter') onEnter() {
    (this.el.nativeElement as HTMLElement).style.backgroundColor = this.color;
  }

  @HostListener('mouseleave') onLeave() {
    (this.el.nativeElement as HTMLElement).style.backgroundColor = '';
  }
}
