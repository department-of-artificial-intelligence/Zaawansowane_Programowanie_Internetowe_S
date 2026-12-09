import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';

// Komponent główny zadania 1 – trzy przyciski, a pod nimi komponent wybrany przez router
@Component({
  selector: 'app-zadanie1',
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  templateUrl: './zadanie1.html',
  styleUrl: './zadanie1.css',
})
export class Zadanie1 {}
