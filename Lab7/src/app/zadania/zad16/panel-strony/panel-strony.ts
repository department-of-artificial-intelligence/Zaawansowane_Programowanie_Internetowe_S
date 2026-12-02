import { Component, inject } from '@angular/core';
import { StronyService } from '../../../services/strony.service';
import { PotwierdzenieUsuniecia } from '../../wspolne/potwierdzenie-usuniecia/potwierdzenie-usuniecia';
import { SzczegolyStrony } from '../../wspolne/szczegoly-strony/szczegoly-strony';

// Prawa kolumna: szczegóły albo prośba o potwierdzenie - stan odczytany z usługi
@Component({
  selector: 'app-panel-strony',
  imports: [SzczegolyStrony, PotwierdzenieUsuniecia],
  template: `
    @if (serwis.wybrana(); as strona) {
      <app-szczegoly-strony [strona]="strona" (zamknij)="serwis.wybierz(undefined)" />
    }
    @if (serwis.doUsuniecia(); as strona) {
      <app-potwierdzenie-usuniecia [strona]="strona"
                                   (potwierdz)="serwis.potwierdzUsuniecie()"
                                   (anuluj)="serwis.zapytajOUsuniecie(undefined)" />
    }
  `,
})
export class PanelStrony {
  protected readonly serwis = inject(StronyService);
}
