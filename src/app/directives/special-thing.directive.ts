import {Directive, ElementRef, HostListener, inject} from '@angular/core';

@Directive({
  selector: '[appSpecialThing]',
  standalone: true
})
export class SpecialThingDirective {
  private el = inject(ElementRef);

  @HostListener('mouseenter') onMouseEnter() {
    this.highlight('#FF0000');
  }

  @HostListener('mouseleave') onMouseLeave() {
    this.el.nativeElement.style.removeProperty('background-color');
  }

  private highlight(color: string) {
    this.el.nativeElement.style.background = color;
  }
}
