import { Component } from '@angular/core';
import { LicznikService } from '../../services/licznik.service';
import { PrzyciskiLicznika } from './przyciski-licznika/przyciski-licznika';
import { WyswietlaczLicznika } from './wyswietlacz-licznika/wyswietlacz-licznika';

@Component({
  selector: 'app-zad15',
  imports: [PrzyciskiLicznika, WyswietlaczLicznika],
  // własna instancja usługi dla tego zadania (i jego dzieci), niezależna od zadania 14
  providers: [LicznikService],
  template: `
    <app-wyswietlacz-licznika />
    <app-przyciski-licznika />
  `,
})
export class Zad15 {}
