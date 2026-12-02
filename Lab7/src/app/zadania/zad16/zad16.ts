import { Component } from '@angular/core';
import { ListaStron } from './lista-stron/lista-stron';
import { PanelStrony } from './panel-strony/panel-strony';

// Komponent nadrzędny tylko układa dzieci - nie przekazuje im danych ani nie obsługuje zdarzeń
@Component({
  selector: 'app-zad16',
  imports: [ListaStron, PanelStrony],
  template: `
    <div class="row g-3">
      <div class="col-md-6"><app-lista-stron /></div>
      <div class="col-md-6"><app-panel-strony /></div>
    </div>
  `,
})
export class Zad16 {}
