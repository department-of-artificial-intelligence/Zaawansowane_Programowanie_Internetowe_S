import {
  Subscription,
  fromEvent,
  Observable,
  combineLatest,
  throwError,
} from "rxjs";
import {
  map,
  scan,
  take,
  shareReplay,
  switchMap,
  catchError,
  retry,
  filter,
  delay,
} from "rxjs/operators";

//Zadanie 1
const numbers: number[] = [1, 2, 3, 4, 5];
const sumAll = (arr: number[]): number =>
  arr.reduce((acc, current) => acc + current, 0);
console.log("Zadanie 1: ", sumAll(numbers));

//Zadanie 2
const sumParzyste = (arr: number[]): number =>
  arr.filter((num) => num % 2 === 0).reduce((acc, current) => acc + current, 0);
console.log("Zadanie 2: ", sumParzyste(numbers));

//Zadanie 3
const sumWieksze = (arr: number[], liczba: number): number =>
  arr.filter((num) => num > liczba).reduce((acc, current) => acc + current, 0);
console.log("Zadanie 3: ", sumWieksze(numbers, 3));

//Zadanie 4
const greaterThan = (liczba: number, value: number): boolean => value > liczba;
const sumWithgreaterThen = (arr: number[], liczba: number): number =>
  arr
    .filter((num) => greaterThan(liczba, num))
    .reduce((acc, current) => acc + current, 0);
console.log("Zadanie 4: ", sumWithgreaterThen(numbers, 3));

function curry2<T1, T2, T3>(fn: (arg1: T1, arg2: T2) => T3) {
  return (a1: T1) => (a2: T2) => fn(a1, a2);
}

//Zadanie 5
const curryGreaterThan = curry2(greaterThan);
const sumWithCurry = (arr: number[], liczba: number): number =>
  arr
    .filter(curryGreaterThan(liczba))
    .reduce((acc, current) => acc + current, 0);
console.log("Zadanie 5: ", sumWithCurry(numbers, 3));

//Zadanie 6
const values: string[] = ["Ala", "1", "Ewa", "12.4"];
const czyLiczba = (value: string): boolean =>
  value.trim() !== "" && !Number.isNaN(Number(value));
const sumLiczby = (arr: string[]): number =>
  arr
    .filter(czyLiczba)
    .map(Number)
    .reduce((acc, current) => acc + current, 0);
console.log("Zadanie 6: ", sumLiczby(values));

//Zadanie 7-11
class ClickCounterApp {
  private countButton: HTMLButtonElement;
  private toggleButton1: HTMLButtonElement;
  private toggleButton2: HTMLButtonElement;
  private input1: HTMLInputElement;
  private input2: HTMLInputElement;
  private sub1?: Subscription;
  private sub2?: Subscription;
  private counter$: Observable<number>;
  constructor(
    CountBtnId: string,
    toggle1Id: string,
    toggle2Id: string,
    input1Id: string,
    input2Id: string
  ) {
    this.countButton = document.querySelector<HTMLButtonElement>(
      `#${CountBtnId}`
    )!;
    this.toggleButton1 = document.querySelector<HTMLButtonElement>(
      `#${toggle1Id}`
    )!;
    this.toggleButton2 = document.querySelector<HTMLButtonElement>(
      `#${toggle2Id}`
    )!;
    this.input1 = document.querySelector<HTMLInputElement>(`#${input1Id}`)!;
    this.input2 = document.querySelector<HTMLInputElement>(`#${input2Id}`)!;
    this.counter$ = fromEvent(this.countButton, "click").pipe(
      map(() => 1),
      scan((acc, val) => acc + val, 0),
      shareReplay(1)
    );
  }

  public init(): void {
    fromEvent(this.toggleButton1, "click").subscribe(() => this.toggleInput1());
    fromEvent(this.toggleButton2, "click").subscribe(() => this.toggleInput2());
  }

  private toggleInput1(): void {
    if (this.sub1) {
      this.sub1.unsubscribe();
      this.sub1 = undefined;
    } else {
      this.sub1 = this.counter$.subscribe((count) => {
        this.input1.value = String(count);
      });
    }
  }
  private toggleInput2(): void {
    if (this.sub2) {
      this.sub2.unsubscribe();
      this.sub2 = undefined;
    } else {
      this.sub2 = this.counter$.subscribe((count) => {
        this.input2.value = String(count);
      });
    }
  }
}

const app = new ClickCounterApp(
  "btnCount",
  "BtnToggle1",
  "BtnToggle2",
  "input1",
  "input2"
);
app.init();
//Zadanie 12-14
class App {
  private input: HTMLInputElement;
  private inputLength: HTMLInputElement;
  private paragraph: HTMLParagraphElement;
  constructor(inputId: string, inputLengthId: string, paragraphId: string) {
    this.input = document.querySelector<HTMLInputElement>(`#${inputId}`)!;
    this.inputLength = document.querySelector<HTMLInputElement>(
      `#${inputLengthId}`
    )!;
    this.paragraph = document.querySelector<HTMLParagraphElement>(
      `#${paragraphId}`
    )!;
  }
  public start() {
    this.paragraphShow();
  }
  private paragraphShow(): void {
    const text = fromEvent(this.input, "input").pipe(
      map(() => this.input.value)
    );
    const length = fromEvent(this.inputLength, "input").pipe(
      map(() => this.inputLength.value)
    );
    combineLatest([text, length])
      .pipe(
        map(([text, length]) => {
          const minLength = Number(length);
          if (length.trim() === "" || Number.isNaN(minLength)) {
            return text;
          }
          return text.length > minLength ? text : "";
        })
      )
      .subscribe((str: string) => (this.paragraph.innerHTML = str));
  }
}
let app1 = new App("input", "inputLength", "paragraph");
app1.start();

//Zadania 15-18
class Pole {
  private inputHeight: HTMLInputElement;
  private inputWidth: HTMLInputElement;
  private paragraph: HTMLParagraphElement;
  constructor(inputId: string, inputLengthId: string, paragraphId: string) {
    this.inputHeight = document.querySelector<HTMLInputElement>(`#${inputId}`)!;
    this.inputWidth = document.querySelector<HTMLInputElement>(
      `#${inputLengthId}`
    )!;
    this.paragraph = document.querySelector<HTMLParagraphElement>(
      `#${paragraphId}`
    )!;
  }
  public start() {
    this.paragraphShow();
  }
  showError(error: Error) {
    this.paragraph.innerHTML = error.message;
  }

  private paragraphShow(): void {
    const height = fromEvent(this.inputHeight, "input").pipe(
      map(() => this.inputHeight.value)
    );
    const width = fromEvent(this.inputWidth, "input").pipe(
      map(() => this.inputWidth.value)
    );
    combineLatest([height, width])
      .pipe(
        filter(([h, w]) => h.trim() !== "" && w.trim() !== ""),
        map(([height, width]) => {
          const a = Number(height);
          if (Number.isNaN(a)) {
            throw new Error("Wysokość musi być liczbą");
          }
          const b = Number(width);
          if (Number.isNaN(b)) {
            throw new Error("Szerokość musi być liczbą");
          }
          return a * b;
        }),
        catchError((err: Error, caught) => {
          this.showError(err);
          return caught;
        }),
        retry(3)
      )
      .subscribe((str: number) => (this.paragraph.innerHTML = String(str)));
  }
}
let pole = new Pole("height", "width", "paragraph1");
pole.start();

//Zadania 19-20
class Sledz {
  private box: HTMLDivElement;
  constructor(boxId: string) {
    this.box = document.querySelector<HTMLDivElement>(`#${boxId}`)!;
  }
  public start(): void {
    fromEvent<MouseEvent>(document, "mousemove")
      .pipe(
        map((event: MouseEvent) => ({
          x: event.clientX,
          y: event.clientY,
        })),
        delay(100)
      )
      .subscribe((coords) => {
        this.box.style.left = `${coords.x - 25}px`;
        this.box.style.top = `${coords.y - 25}px`;
      });
  }
}
let sledz = new Sledz("box");
sledz.start();
