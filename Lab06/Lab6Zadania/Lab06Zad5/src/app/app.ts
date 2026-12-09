
import { Component } from '@angular/core';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [NgClass],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  ulubioneLinki = [
    { nazwa: 'Google', adres: 'https://www.google.com' },
    { nazwa: 'YouTube', adres: 'https://www.youtube.com' },
    { nazwa: 'Facebook', adres: 'https://www.facebook.com' },
    { nazwa: 'Wikipedia', adres: 'https://www.wikipedia.org'},
    { nazwa: 'GitHub', adres: 'https://github.com' }
  ];

  wybranyLink: string | null = null;

  zaznaczLink(link: string) {
    if (this.wybranyLink === link) {
      this.wybranyLink = null;
    } else {
      this.wybranyLink = link;
    }
  }

}
