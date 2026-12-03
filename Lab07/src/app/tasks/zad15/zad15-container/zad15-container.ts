import { Component } from '@angular/core';
import { Zad15Controls } from '../zad15-controls/zad15-controls';
import { Zad15Display } from '../zad15-display/zad15-display';

@Component({
  selector: 'app-zad15-container',
  imports: [Zad15Controls, Zad15Display],
  templateUrl: './zad15-container.html',
  styleUrl: './zad15-container.css'
})
export class Zad15Container {}