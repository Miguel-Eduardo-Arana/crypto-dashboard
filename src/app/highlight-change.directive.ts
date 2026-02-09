import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChanges } from '@angular/core';

@Directive({
  selector: '[appHighlightChange]',
  standalone: false // Importante para tu AppModule
})
export class HighlightChangeDirective implements OnChanges {
  @Input('appHighlightChange') price!: number;

  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnChanges(changes: SimpleChanges) {
    const prevValue = changes['price']?.previousValue;
    const currValue = changes['price']?.currentValue;

    // Solo animamos si hay un valor previo (evita el flash al cargar)
    if (prevValue !== undefined && prevValue !== currValue) {
      const className = currValue > prevValue ? 'flash-up' : 'flash-down';
      
      // Aplicamos la clase de CSS
      this.renderer.addClass(this.el.nativeElement, className);
      
      // La quitamos después de que termine la animación (definida en tu CSS)
      setTimeout(() => {
        this.renderer.removeClass(this.el.nativeElement, className);
      }, 300);
    }
  }
}