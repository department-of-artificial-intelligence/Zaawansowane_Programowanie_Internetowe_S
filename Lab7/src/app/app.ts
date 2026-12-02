import { Component, computed, signal } from '@angular/core';
import { ContactsList } from './components/contacts-list/contacts-list';
import { Zad01 } from './zadania/zad01/zad01';
import { Zad02 } from './zadania/zad02/zad02';
import { Zad03 } from './zadania/zad03/zad03';
import { Zad04 } from './zadania/zad04/zad04';
import { Zad05 } from './zadania/zad05/zad05';
import { Zad06 } from './zadania/zad06/zad06';
import { Zad07 } from './zadania/zad07/zad07';
import { Zad08 } from './zadania/zad08/zad08';
import { Zad09 } from './zadania/zad09/zad09';
import { Zad10 } from './zadania/zad10/zad10';
import { Zad11 } from './zadania/zad11/zad11';
import { Zad12 } from './zadania/zad12/zad12';
import { Zad13 } from './zadania/zad13/zad13';
import { Zad14 } from './zadania/zad14/zad14';
import { Zad15 } from './zadania/zad15/zad15';
import { Zad16 } from './zadania/zad16/zad16';
import { Zad17 } from './zadania/zad17/zad17';
import { Zad21 } from './zadania/zad21/zad21';
import { Zad23 } from './zadania/zad23/zad23';

// 0 = aplikacja z kontaktami z instrukcji (zawiera zadania 18, 19, 20, 22 i 24)
const KONTAKTY = 0;

@Component({
  selector: 'app-root',
  imports: [ContactsList, Zad01, Zad02, Zad03, Zad04, Zad05, Zad06, Zad07, Zad08, Zad09, Zad10, Zad11, Zad12, Zad13, Zad14, Zad15, Zad16, Zad17, Zad21, Zad23],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly KONTAKTY = KONTAKTY;
  protected readonly zadania = [
    { numer: 1, tytul: "Dwa komponenty: przycisk pokazuje drugi", opis: "" },
    { numer: 2, tytul: "Drugi komponent prosi o ukrycie (output)", opis: "" },
    { numer: 3, tytul: "Pytanie Tak / Nie", opis: "" },
    { numer: 4, tytul: "Lista stron i szczegóły", opis: "" },
    { numer: 5, tytul: "Usuwanie z potwierdzeniem", opis: "" },
    { numer: 6, tytul: "Galeria: miniatury i zdjęcie", opis: "" },
    { numer: 7, tytul: "Galeria z przyciskami", opis: "" },
    { numer: 8, tytul: "Tekst z pola w paragrafie (ngModel)", opis: "" },
    { numer: 9, tytul: "Dwa zsynchronizowane pola", opis: "" },
    { numer: 10, tytul: "Dodawanie stron w formularzu", opis: "" },
    { numer: 11, tytul: "Edycja stron", opis: "" },
    { numer: 12, tytul: "Wymagane pola i komunikaty", opis: "" },
    { numer: 13, tytul: "Zapisz aktywny przy poprawnym formularzu", opis: "" },
    { numer: 14, tytul: "Licznik w usłudze", opis: "" },
    { numer: 15, tytul: "Przyciski i wyświetlacz komunikują się przez usługę", opis: "" },
    { numer: 16, tytul: "Lista stron w usłudze", opis: "" },
    { numer: 17, tytul: "Galeria w usłudze", opis: "" },
    { numer: 18, tytul: "Kontakty: usuwanie i edycja", opis: "Przyciski „Edytuj” i „Usuń” przy każdym kontakcie. Usunięcie wymaga potwierdzenia w oknie dialogowym." },
    { numer: 19, tytul: "Kontakty: StarRating z model()", opis: "Gwiazdki przy każdym kontakcie zmieniają ocenę zapisaną w usłudze, a przycisk „Wyzeruj ocenę” ustawia ją z kodu rodzica." },
    { numer: 20, tytul: "Kontakty: StarRating tylko do odczytu", opis: "Kliknij kontakt – w szczegółach ocena jest wyświetlana z [readonly]=true i nie da się jej zmienić." },
    { numer: 21, tytul: "Counter: input.required i output", opis: "" },
    { numer: 22, tytul: "Kontakty: Wyczyść formularz (viewChild)", opis: "Kliknij „Dodaj” albo „Edytuj” – przycisk „Wyczyść formularz” resetuje pola przez NgForm uzyskany z viewChild()." },
    { numer: 23, tytul: "Lista zadań (todo)", opis: "" },
    { numer: 24, tytul: "Kontakty: opóźnione wczytywanie", opis: "Przy pierwszym otwarciu przez ok. 1 s widać komunikat „Ładowanie...”. Odśwież stronę (F5), żeby zobaczyć go ponownie." },
  ];
  protected readonly zadaniaWKontaktach = new Set([18, 19, 20, 22, 24]);

  protected readonly wybrane = signal(1);
  protected readonly aktualne = computed(() => this.zadania.find(z => z.numer === this.wybrane()));
  // zadania 18, 19, 20, 22 i 24 to rozbudowa aplikacji z kontaktami
  protected readonly pokazKontakty = computed(
    () => this.wybrane() === KONTAKTY || this.zadaniaWKontaktach.has(this.wybrane()));

  protected wybierz(numer: number) {
    this.wybrane.set(numer);
  }
}
