import { Component, inject } from '@angular/core';
import { Zad16LinkForm } from '../zad16-link-form/zad16-link-form';
import { Zad16LinksService } from '../zad16-links.service';

@Component({
  selector: 'app-zad16-links-list',
  imports: [Zad16LinkForm],
  templateUrl: './zad16-links-list.html',
  styleUrl: './zad16-links-list.css'
})
export class Zad16LinksList {
  // zadanie16
  protected linksService = inject(Zad16LinksService);
}