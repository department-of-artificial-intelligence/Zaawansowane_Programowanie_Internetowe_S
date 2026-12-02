import { Component, input } from '@angular/core';
import { Photo } from '../../photos';

@Component({
  selector: 'app-z6-photo-view',
  templateUrl: './photo-view.html',
  styleUrl: './photo-view.css',
})
export class Z6PhotoView {
  readonly photo = input.required<Photo>();
}
