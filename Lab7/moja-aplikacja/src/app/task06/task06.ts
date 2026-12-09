import { Component, signal } from '@angular/core';
import { photoUrls } from '../data';
import { PhotoView } from '../shared/photo-view';

@Component({
  selector: 'app-task06',
  imports: [PhotoView],
  templateUrl: './task06.html',
  styleUrl: './task06.css',
})
export class Task06 {
  protected photos = photoUrls;
  protected selected = signal(-1);
}
