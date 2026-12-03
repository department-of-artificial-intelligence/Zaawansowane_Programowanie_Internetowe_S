import { Component, inject } from '@angular/core';
import { Zad14TextService } from '../zad14-text.service';

@Component({
  selector: 'app-zad14-text',
  imports: [],
  templateUrl: './zad14-text.html',
  styleUrl: './zad14-text.css'
})
export class Zad14Text {
  // zadanie14
  protected textService = inject(Zad14TextService);

  protected onInput(event: Event) {
    const value = (event.target as HTMLInputElement).value;
    this.textService.updateText(value);
  }
}