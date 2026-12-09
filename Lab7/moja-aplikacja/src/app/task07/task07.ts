import { Component, signal } from '@angular/core';
import { photoUrls } from '../data';
import { PhotoView } from '../shared/photo-view';

@Component({
  selector: 'app-task07',
  imports: [PhotoView],
  templateUrl: './task07.html',
  styleUrl: './task07.css',
})
export class Task07 {
  protected photos = photoUrls;
  protected selected = signal(0);
}
