import { Component } from '@angular/core';
// zadanie1
import { First } from './tasks/zad1/first/first';
// zadanie2
import { Zad2First } from './tasks/zad2/zad2-first/zad2-first';
// zadanie3
import { Zad3First } from './tasks/zad3/zad3-first/zad3-first';
// zadanie4
import { Zad4LinksList } from './tasks/zad4/zad4-links-list/zad4-links-list';
// zadanie5
import { Zad5LinksList } from './tasks/zad5/zad5-links-list/zad5-links-list';
// zadanie6
import { Zad6Gallery } from './tasks/zad6/zad6-gallery/zad6-gallery';
// zadanie7
import { Zad7Gallery } from './tasks/zad7/zad7-gallery/zad7-gallery';

@Component({
  selector: 'app-root',
  imports: [
    // zadanie1
    First,
    // zadanie2
    Zad2First,
    // zadanie3
    Zad3First,
    // zadanie4
    Zad4LinksList,
    // zadanie5
    Zad5LinksList,
    // zadanie6
    Zad6Gallery,
    // zadanie7
    Zad7Gallery,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {}
