# Zajęcia 7 – komunikacja między komponentami, formularze i usługi

```bash
npm install
npx ng serve
```

Na górze strony są przyciski „Kontakty” i 1–24. „Kontakty” to aplikacja z instrukcji
(lista kontaktów, wyszukiwanie, szczegóły, formularz z walidacją, usługa `ContactService`).

## Gdzie jest które zadanie

| Zadanie | Pliki |
| --- | --- |
| 1–3 | `src/app/zadania/zad01` … `zad03` (rodzic + komponent dziecko w podfolderze) |
| 4–5 | `zad04`, `zad05`, wspólne komponenty w `zadania/wspolne` (szczegóły strony, potwierdzenie usunięcia) |
| 6–7 | `zad06`, `zad07` (zdjęcie w osobnym komponencie) |
| 8–13 | `zad08` … `zad13` (formularze z `FormsModule` i `[(ngModel)]`) |
| 14–15 | `services/licznik.service.ts`, `zad14`, `zad15` |
| 16 | `services/strony.service.ts`, `zad16` |
| 17 | `services/galeria.service.ts`, `zad17` |
| 18 | `services/contact.service.ts` (`updateContact`, `removeContact`), `components/contacts-list`, `components/create-contact`, `components/confirm-dialog` |
| 19–20 | `components/star-rating` (`model(0)`, `input(false)`), oceny w `ContactService` |
| 21 | `zad21/counter` |
| 22 | `components/create-contact` (przycisk „Wyczyść formularz”, `viewChild.required(NgForm)`) |
| 23 | `services/todo.service.ts`, `zad23` |
| 24 | `components/contacts-list` (`setTimeout` w `ngOnInit`, `@if/@else`) |

## Jak zinterpretowałem odwołania do innych zadań

Numery w treści niektórych zadań wskazują na inne numery niż w tej instrukcji. Przyjąłem:

- **Zadanie 4** („rozszerz zadanie 6”) – lista ulubionych stron z wyborem pojedynczym z zadania 6 z poprzednich zajęć.
- **Zadanie 10** („zmodyfikuj zadanie 16”) – lista stron z zadania 5 (szczegóły + usuwanie).
- **Zadania 14–15** („zmodyfikuj zadanie 8”, „przyciski do modyfikacji stanu”) – licznik ±1/±2 z zadania 8 z poprzednich zajęć.
- **Zadanie 16** („zmodyfikuj zadanie 24”) – lista stron z formularzem z zadania 13.
- **Zadanie 17** („zmodyfikuj zadanie 18”) – galeria z zadania 7.

## Uwagi

- **Zadanie 9:** oba pola są połączone przez `[(ngModel)]` z tą samą właściwością, więc zmiana jednego od razu zmienia drugie.
- **Zadanie 12 a 13:** w 12 przycisk „zapisz” jest zawsze aktywny, a próba zapisu pustego formularza pokazuje komunikaty
  przy wszystkich polach (`markAsDirty`, jak w kodzie 7.25). W 13 przycisk jest nieaktywny, dopóki formularz nie jest poprawny.
- **Zadania 14–15:** w usługach opartych na signalach rolę „zdarzenia o zmianie stanu” pełni signal tylko do odczytu
  (`asReadonly()`): każdy komponent, który odczytuje go w szablonie, odświeża się po zmianie. Zadanie 15 ma własną
  instancję usługi (`providers: [LicznikService]`), więc jego licznik jest niezależny od zadania 14.
- **Zadanie 18:** edycja korzysta z tego samego formularza co dodawanie (`contactToEdit = input<Contact | undefined>()`).
- **Zadania 19–20:** ocenę zmienia się gwiazdkami na liście kontaktów, a w szczegółach kontaktu jest tylko do odczytu.
- **Zadanie 24:** komunikat „Ładowanie...” widać przy pierwszym otwarciu aplikacji z kontaktami; potem dane są już w usłudze.
