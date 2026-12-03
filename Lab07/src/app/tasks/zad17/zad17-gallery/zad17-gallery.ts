import { Component, inject } from '@angular/core';
import { Zad17GalleryService } from '../zad17-gallery.service';
import { Zad17PhotoView } from '../zad17-photo-view/zad17-photo-view';

@Component({
  selector: 'app-zad17-gallery',
  imports: [Zad17PhotoView],
  templateUrl: './zad17-gallery.html',
  styleUrl: './zad17-gallery.css'
})
export class Zad17Gallery {
  // zadanie17
  protected galleryService = inject(Zad17GalleryService);
}