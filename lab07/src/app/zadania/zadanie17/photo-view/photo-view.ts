import { Component, inject } from '@angular/core';
import { PhotoService } from '../photo.service';

@Component({
  selector: 'app-z17-photo-view',
  templateUrl: './photo-view.html',
  styleUrl: './photo-view.css',
})
export class Z17PhotoView {
  protected readonly photoService = inject(PhotoService);
}
