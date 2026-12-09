import { Component, input } from '@angular/core';

@Component({
  selector: 'app-photo-view',
  imports: [],
  templateUrl: './photo-view.html',
  styleUrl: './photo-view.css',
})
export class PhotoView {
  src = input.required<string>();
}
