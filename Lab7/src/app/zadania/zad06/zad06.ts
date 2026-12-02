import { Component, signal } from '@angular/core';
import { Zdjecie, ZDJECIA } from '../../model/zdjecie';
import { PodgladZdjecia } from './podglad-zdjecia/podglad-zdjecia';

@Component({
  selector: 'app-zad06',
  imports: [PodgladZdjecia],
  templateUrl: './zad06.html',
  styleUrl: '../galeria.css',
})
export class Zad06 {
  protected readonly zdjecia = ZDJECIA;
  protected readonly wybrane = signal<Zdjecie | undefined>(undefined);
}
