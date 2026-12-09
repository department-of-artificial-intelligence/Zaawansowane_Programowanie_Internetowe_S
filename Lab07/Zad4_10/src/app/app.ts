
import { Component } from '@angular/core';
import { Szczegoly } from './szczegoly/szczegoly';
import { Potwierdzenie } from './potwierdzenie/potwierdzenie';
import { Strona } from './strona';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Szczegoly, Potwierdzenie],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  strony: Strona[] = [
    {
      nazwa: 'Google',
      adres: 'https://www.google.com',
      opis: 'Popularna wyszukiwarka internetowa.'
    },
    {
      nazwa: 'YouTube',
      adres: 'https://www.youtube.com',
      opis: 'Serwis do oglądania i udostępniania filmów.'
    },
    {
      nazwa: 'Wikipedia',
      adres: 'https://www.wikipedia.org',
      opis: 'Internetowa encyklopedia.'
    },
    {
      nazwa: 'GitHub',
      adres: 'https://github.com',
      opis: 'Platforma do przechowywania kodu.'
    },
    {
      nazwa: 'Facebook',
      adres: 'https://www.facebook.com',
      opis: 'Portal społecznościowy.'
    }
  ];

  widok: 'lista' | 'szczegoly' | 'potwierdzenie' = 'lista';

  wybranaStrona: Strona | null = null;
  stronaDoUsuniecia: Strona | null = null;

  // Dane formularza
  nazwa: string = '';
  adres: string = '';
  opis: string = '';

  formularzWidoczny: boolean = false;
  edytowanaStrona: Strona | null = null;

  pokazSzczegoly(strona: Strona) {
    this.wybranaStrona = strona;
    this.widok = 'szczegoly';
  }

  rozpocznijDodawanie() {
    this.wyczyscFormularz();
    this.edytowanaStrona = null;
    this.formularzWidoczny = true;
  }

  rozpocznijEdycje(strona: Strona) {
    this.edytowanaStrona = strona;

    this.nazwa = strona.nazwa;
    this.adres = strona.adres;
    this.opis = strona.opis;

    this.formularzWidoczny = true;
    this.wybranaStrona = null;
    this.widok = 'lista';
  }

  zapiszStrone() {

    if (
      !this.nazwa.trim() ||
      !this.adres.trim() ||
      !this.opis.trim()
    ) {
      return;
    }

    if (this.edytowanaStrona) {

      const index = this.strony.indexOf(this.edytowanaStrona);

      if (index !== -1) {
        this.strony[index] = {
          nazwa: this.nazwa.trim(),
          adres: this.adres.trim(),
          opis: this.opis.trim()
        };
      }

    } else {

      this.strony.push({
        nazwa: this.nazwa.trim(),
        adres: this.adres.trim(),
        opis: this.opis.trim()
      });

    }

    this.anulujFormularz();
  }

  anulujFormularz() {
    this.wyczyscFormularz();
    this.formularzWidoczny = false;
    this.edytowanaStrona = null;
  }

  wyczyscFormularz() {
    this.nazwa = '';
    this.adres = '';
    this.opis = '';
  }

  rozpocznijUsuwanie(strona: Strona) {
    this.stronaDoUsuniecia = strona;
    this.widok = 'potwierdzenie';
  }

  usunStrone() {
    if (this.stronaDoUsuniecia) {
      this.strony = this.strony.filter(
        strona => strona !== this.stronaDoUsuniecia
      );
    }

    this.stronaDoUsuniecia = null;
    this.wybranaStrona = null;
    this.widok = 'lista';
  }

  anulujUsuwanie() {
    this.stronaDoUsuniecia = null;

    if (this.wybranaStrona) {
      this.widok = 'szczegoly';
    } else {
      this.widok = 'lista';
    }
  }

  powrotDoListy() {
    this.wybranaStrona = null;
    this.widok = 'lista';
  }

}
