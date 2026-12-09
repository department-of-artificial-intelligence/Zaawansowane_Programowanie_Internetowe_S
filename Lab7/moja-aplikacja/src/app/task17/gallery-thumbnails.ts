import { Component, inject } from '@angular/core';
import { GalleryService } from '../services/gallery.service';

@Component({
  selector: 'app-gallery-thumbnails',
  imports: [],
  templateUrl: './gallery-thumbnails.html',
  styleUrl: './gallery-thumbnails.css',
})
export class GalleryThumbnails {
  protected gallery = inject(GalleryService);
}
