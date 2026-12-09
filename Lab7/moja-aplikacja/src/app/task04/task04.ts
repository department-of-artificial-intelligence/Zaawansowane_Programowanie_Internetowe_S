import { Component, signal } from '@angular/core';
import { createLinks } from '../data';
import { Link } from '../Model/link';
import { LinkDetails } from '../shared/link-details';

@Component({
  selector: 'app-task04',
  imports: [LinkDetails],
  templateUrl: './task04.html',
})
export class Task04 {
  protected links = createLinks();
  protected selected = signal<Link | undefined>(undefined);
}
