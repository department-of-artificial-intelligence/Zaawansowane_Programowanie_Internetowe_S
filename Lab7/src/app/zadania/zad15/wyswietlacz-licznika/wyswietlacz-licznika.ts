import { Component, inject } from '@angular/core';
import { LicznikService } from '../../../services/licznik.service';

// Tylko wyświetla stan - odświeża się sam, gdy zmieni się signal w usłudze
@Component({
  selector: 'app-wyswietlacz-licznika',
  imports: [],
  template: `<p class="display-6">{{ licznik.wartosc() }}</p>`,
})
export class WyswietlaczLicznika {
  protected readonly licznik = inject(LicznikService);
}
