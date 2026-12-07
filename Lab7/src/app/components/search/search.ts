import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-search',
  imports: [],
  templateUrl: './search.html',
  styleUrl: './search.css'
})
export class Search {
  resultsCount = input(0);
  search = output<string>();

  protected change(ev: Event) {
    let str = (ev.target as HTMLInputElement).value;
    this.search.emit(str);
  }
}