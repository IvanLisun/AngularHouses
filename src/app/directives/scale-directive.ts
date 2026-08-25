import {Directive, ElementRef, HostListener, inject} from '@angular/core';

@Directive({
    selector: '[appScaleDirective]',
    standalone: true
})
export class ScaleDirective {
    private el = inject(ElementRef);

    constructor() {
        this.el.nativeElement.style.transition = "transform 0.3s ease";
    }

    @HostListener('mouseenter') onMouseEnter() {
        this.scaleElement('scale(1.1)');
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.scaleElement('scale(1)');
    }

    private scaleElement(transformValue: string) {
        this.el.nativeElement.style.transform = transformValue;
    }
}