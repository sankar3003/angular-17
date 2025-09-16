import { Component, Directive } from '@angular/core';

@Component({
  selector: '[appHighlight]',
  standalone:true,
  template: `<ng-content></ng-content>`,
  styles: [`
    :host {
      background-color: yellow;
      padding: 4px;
    }
  `]
})
export class HighlightDirective {



}
