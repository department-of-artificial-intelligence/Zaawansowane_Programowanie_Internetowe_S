import { Component } from '@angular/core';
import { GalleryService } from '../services/gallery.service';
import { GalleryThumbnails } from './gallery-thumbnails';
import { GalleryViewer } from './gallery-viewer';

@Component({
  selector: 'app-task17',
  imports: [GalleryThumbnails, GalleryViewer],
  providers: [GalleryService],
  templateUrl: './task17.html',
})
export class Task17 {}
