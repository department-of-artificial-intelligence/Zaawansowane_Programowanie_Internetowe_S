import { OperatorFunction, fromEvent, switchMap } from "rxjs";
import { AjaxError, ajax } from "rxjs/ajax";
import {
  debounceTime,
  map,
  retry,
  distinctUntilChanged,
  mergeMap,
  delay,
  scan,
  concatMap,
} from "rxjs/operators";

//Zadania 21-22
interface Osoba {
  id: number;
  imie: string;
  nazwisko: string;
}
class DataFetcherApp {
  private url: string;
  private table: HTMLTableElement;

  constructor(url: string, tableId: string) {
    this.url = url;
    this.table = document.querySelector<HTMLTableElement>(`#${tableId}`)!;
  }

  public start(): void {
    ajax(this.url).subscribe({
      next: (response) => {
        const dane = response.response as Osoba[];
        const wiersze = dane
          .map(
            (osoba) => `<tr>
              <td>${osoba.id}</td>
              <td>${osoba.imie}</td>
              <td>${osoba.nazwisko}</td>
            </tr>`
          )
          .join("");
        this.table.innerHTML = `<tr>
            <th>ID</th>
            <th>Imię</th>
            <th>Nazwisko</th>
          </tr>
          ${wiersze}`;
      },
      error: (err) => {
        console.error("Błąd pobierania danych:", err);
      },
    });
  }
}

const app = new DataFetcherApp("dane.json", "dataTable");
app.start();

//Zadanie 23
class FormApp {
  private form: HTMLFormElement;
  private inputImie: HTMLInputElement;
  private inputNazwisko: HTMLInputElement;
  private inputWiek: HTMLInputElement;

  constructor(
    formId: string,
    imieId: string,
    nazwiskoId: string,
    wiekId: string
  ) {
    this.form = document.querySelector<HTMLFormElement>(`#${formId}`)!;
    this.inputImie = document.querySelector<HTMLInputElement>(`#${imieId}`)!;
    this.inputNazwisko = document.querySelector<HTMLInputElement>(
      `#${nazwiskoId}`
    )!;
    this.inputWiek = document.querySelector<HTMLInputElement>(`#${wiekId}`)!;
  }

  public start(): void {
    fromEvent<SubmitEvent>(this.form, "submit")
      .pipe(
        switchMap((event) => {
          event.preventDefault();

          return ajax({
            url: "http://localhost:9000/proceed",
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: {
              imie: this.inputImie.value,
              nazwisko: this.inputNazwisko.value,
              wiek: this.inputWiek.value,
            },
          });
        })
      )
      .subscribe({
        next: (response) => {
          console.log("Odpowiedz serwera:", response.response);
        },
        error: (err) => {
          console.error("Blad wysylania: ", err);
        },
      });
  }
}
const formApp = new FormApp("form", "imie", "nazwisko", "wiek");
formApp.start();

//Zadanie 24
class ErrorApp {
  private url: string;
  private paragraph: HTMLParagraphElement;

  constructor(url: string, paragraphId: string) {
    this.url = url;
    this.paragraph = document.querySelector<HTMLParagraphElement>(
      `#${paragraphId}`
    )!;
  }
  public start(): void {
    ajax(this.url).subscribe({
      next: (response) => {
        this.paragraph.textContent = `Otrzymano dane: ${response}`;
      },
      error: (err: AjaxError) => {
        this.paragraph.textContent = `Blad ${err.status}`;
      },
    });
  }
}
const error = new ErrorApp("http://localhost:9000/error", "message");
error.start();

//Zadanie 25
class RetryApp {
  private url: string;
  private paragraph: HTMLParagraphElement;

  constructor(url: string, paragraphId: string) {
    this.url = url;
    this.paragraph = document.querySelector<HTMLParagraphElement>(
      `#${paragraphId}`
    )!;
  }
  public start(): void {
    ajax(this.url)
      .pipe(retry(2))
      .subscribe({
        next: (response) => {
          const data =
            typeof response.response === "string"
              ? response.response
              : JSON.stringify(response.response);
          this.paragraph.textContent = `Odpowiedz serwera: ${data}`;
        },
        error: (err: AjaxError) => {
          this.paragraph.textContent = `Blad ${err.status}`;
        },
      });
  }
}
const retryApp = new RetryApp("http://localhost:9000/error1", "message2");
retryApp.start();

//Zadanie 26
class SearchApp {
  private url: string;
  private input: HTMLInputElement;
  private result: HTMLUListElement;

  constructor(url: string, inputId: string, resultId: string) {
    this.url = url;
    this.input = document.querySelector<HTMLInputElement>(`#${inputId}`)!;
    this.result = document.querySelector<HTMLUListElement>(`#${resultId}`);
  }
  public start(): void {
    fromEvent(this.input, "input")
      .pipe(
        map(() => this.input.value.trim()),
        debounceTime(500),
        distinctUntilChanged(),
        switchMap((query) =>
          ajax.getJSON<Record<string, unknown>[]>(this.url).pipe(
            map((items) => ({
              query,
              matched: items.filter((item) =>
                JSON.stringify(item).toLowerCase().includes(query.toLowerCase())
              ),
            }))
          )
        )
      )
      .subscribe({
        next: ({ query, matched }) => {
          if (matched.length === 0) {
            this.result.innerHTML = `<li>Brak wyników dla: "${query}"</li>`;
            return;
          }

          this.result.innerHTML = matched
            .map(
              (item) =>
                `<li>[Szukane: "${query}"] ${Object.values(item).join(
                  " "
                )}</li>`
            )
            .join("");
        },
        error: (err) => {
          console.error("Błąd wyszukiwania:", err);
        },
      });
  }
}
const searchApp = new SearchApp(
  "http://localhost:9000/dane.json",
  "search",
  "result"
);
searchApp.start();

//Zadanie 27
class RequestVariantApp {
  private button: HTMLButtonElement;
  private currentResult: HTMLParagraphElement;
  private logList: HTMLUListElement;
  private flattenOperator: OperatorFunction<number, string>;

  constructor(
    buttonId: string,
    resultId: string,
    logId: string,
    flattenOperator: OperatorFunction<number, string>
  ) {
    this.button = document.querySelector<HTMLButtonElement>(`#${buttonId}`)!;
    this.currentResult = document.querySelector<HTMLParagraphElement>(
      `#${resultId}`
    )!;
    this.logList = document.querySelector<HTMLUListElement>(`#${logId}`)!;
    this.flattenOperator = flattenOperator;
  }

  public start(): void {
    fromEvent(this.button, "click")
      .pipe(
        scan((count) => count + 1, 0),
        this.flattenOperator
      )
      .subscribe((message) => {
        this.currentResult.textContent = `Aktualny wynik: ${message}`;
        this.logList.innerHTML += `<li>${message}</li>`;
      });
  }
}

const fakeServerRequest = (clickNumber: number) =>
  ajax("http://localhost:9000/dane.json").pipe(
    delay(1500),
    map(
      () =>
        `Odpowiedź dla kliknięcia #${clickNumber} (godz. ${new Date().toLocaleTimeString()})`
    )
  );

new RequestVariantApp(
  "btnSwitch",
  "resSwitch",
  "logSwitch",
  switchMap(fakeServerRequest)
).start();

new RequestVariantApp(
  "btnMerge",
  "resMerge",
  "logMerge",
  mergeMap(fakeServerRequest)
).start();

new RequestVariantApp(
  "btnConcat",
  "resConcat",
  "logConcat",
  concatMap(fakeServerRequest)
).start();
