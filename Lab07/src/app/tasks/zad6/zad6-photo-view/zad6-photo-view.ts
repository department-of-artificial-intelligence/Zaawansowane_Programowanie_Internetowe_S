import { Component, input } from '@angular/core';

// zadanie6
export interface Photo {
  id: number;
  title: string;
  url: string;
}

@Component({
  selector: 'app-zad6-photo-view',
  imports: [],
  templateUrl: './zad6-photo-view.html',
  styleUrl: './zad6-photo-view.css',
})
export class Zad6PhotoView {
  // zadanie6
  photo = input.required<Photo>();
}
