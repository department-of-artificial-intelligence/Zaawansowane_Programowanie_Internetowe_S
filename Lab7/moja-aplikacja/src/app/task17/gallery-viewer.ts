import { Component, inject } from '@angular/core';
import { GalleryService } from '../services/gallery.service';

@Component({
  selector: 'app-gallery-viewer',
  imports: [],
  templateUrl: './gallery-viewer.html',
  styleUrl: './gallery-viewer.css',
})
export class GalleryViewer {
  protected gallery = inject(GalleryService);
}
