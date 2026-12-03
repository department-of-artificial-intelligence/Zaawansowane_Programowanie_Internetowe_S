import { Component, inject } from '@angular/core';
import { Zad17GalleryService } from '../zad17-gallery.service';

@Component({
  selector: 'app-zad17-photo-view',
  imports: [],
  templateUrl: './zad17-photo-view.html',
  styleUrl: './zad17-photo-view.css'
})
export class Zad17PhotoView {
  // zadanie17
  protected galleryService = inject(Zad17GalleryService);
}