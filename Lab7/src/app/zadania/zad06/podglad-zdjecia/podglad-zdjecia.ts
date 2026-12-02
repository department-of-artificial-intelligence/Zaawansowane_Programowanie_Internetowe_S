import { Component, input } from '@angular/core';
import { Zdjecie } from '../../../model/zdjecie';

@Component({
  selector: 'app-podglad-zdjecia',
  imports: [],
  template: `
    <figure class="mb-2">
      <img class="img-fluid rounded" [src]="zdjecie().adres" [alt]="zdjecie().opis" />
      <figcaption class="mt-1">{{ zdjecie().opis }}</figcaption>
    </figure>
  `,
})
export class PodgladZdjecia {
  zdjecie = input.required<Zdjecie>();
}
