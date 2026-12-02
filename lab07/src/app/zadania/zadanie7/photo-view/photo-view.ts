import { Component, input, output } from '@angular/core';
import { Photo } from '../../photos';

@Component({
  selector: 'app-z7-photo-view',
  templateUrl: './photo-view.html',
  styleUrl: './photo-view.css',
})
export class Z7PhotoView {
  readonly photo = input.required<Photo>();
  readonly previous = output<void>();
  readonly next = output<void>();

  protected goPrevious() {
    this.previous.emit();
  }

  protected goNext() {
    this.next.emit();
  }
}
