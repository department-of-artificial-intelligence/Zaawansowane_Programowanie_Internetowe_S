import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  //ZADANIE1
  protected readonly fullName = signal('');

  protected showName() {
    this.fullName.set('Jan Kowalski');
  }

  //ZADANIE2
  protected readonly paragraphClass = signal<string | undefined>(undefined);

  protected setLargeText() {
    this.paragraphClass.set('large-text');
  }

  protected setGreenStrike() {
    this.paragraphClass.set('green-strike');
  }

  //ZADANIE3
  protected readonly paragraphClasses3 = signal({
    'large-text': false,
    'green-strike': false,
  });

  protected setLargeText3() {
    this.paragraphClasses3.update((c) => ({ ...c, 'large-text': true }));
  }

  protected setGreenStrike3() {
    this.paragraphClasses3.update((c) => ({ ...c, 'green-strike': true }));
  }

  //ZADANIE4
  protected readonly paragraphClasses4 = signal({
    'large-text': false,
    'green-strike': false,
  });

  protected toggleLargeText4() {
    this.paragraphClasses4.update((c) => ({ ...c, 'large-text': !c['large-text'] }));
  }

  protected toggleGreenStrike4() {
    this.paragraphClasses4.update((c) => ({ ...c, 'green-strike': !c['green-strike'] }));
  }

  //ZADANIE5
  protected readonly links5 = signal([
    { name: 'Angular', url: 'https://angular.dev', selected: false },
    { name: 'Google', url: 'https://www.google.com', selected: false },
    { name: 'GitHub', url: 'https://github.com', selected: false },
  ]);

  protected toggleLink5(event: Event, index: number) {
    event.preventDefault();
    this.links5.update((items) =>
      items.map((item, i) => (i === index ? { ...item, selected: !item.selected } : item)),
    );
  }

  //ZADANIE6
  protected readonly links6 = signal([
    { name: 'Angular', url: 'https://angular.dev' },
    { name: 'Google', url: 'https://www.google.com' },
    { name: 'GitHub', url: 'https://github.com' },
  ]);

  protected readonly selectedLinkIndex6 = signal<number | null>(null);

  protected selectLink6(event: Event, index: number) {
    event.preventDefault();
    this.selectedLinkIndex6.set(index);
  }

  //ZADANIE7
  protected readonly counter7 = signal(0);

  protected increment7() {
    this.counter7.update((v) => v + 1);
  }

  protected decrement7() {
    this.counter7.update((v) => v - 1);
  }

  //ZADANIE8
  protected readonly counter8 = signal(0);

  protected changeCounter8(delta: number) {
    this.counter8.update((v) => v + delta);
  }

  //ZADANIE9
  protected readonly photos9 = [
    'https://picsum.photos/id/10/400/250',
    'https://picsum.photos/id/20/400/250',
    'https://picsum.photos/id/30/400/250',
  ];

  protected readonly currentPhotoIndex9 = signal(0);
  protected readonly galleryMessage9 = signal('');

  protected prevPhoto9() {
    if (this.currentPhotoIndex9() === 0) {
      this.galleryMessage9.set('To jest pierwsze zdjęcie i nie może być wyświetlone wcześniejsze.');
    } else {
      this.galleryMessage9.set('');
      this.currentPhotoIndex9.update((i) => i - 1);
    }
  }

  protected nextPhoto9() {
    if (this.currentPhotoIndex9() === this.photos9.length - 1) {
      this.galleryMessage9.set('To jest ostatnie zdjęcie i nie może być wyświetlone kolejne.');
    } else {
      this.galleryMessage9.set('');
      this.currentPhotoIndex9.update((i) => i + 1);
    }
  }

  //ZADANIE10
  protected readonly photos10 = [
    'https://picsum.photos/id/10/400/250',
    'https://picsum.photos/id/20/400/250',
    'https://picsum.photos/id/30/400/250',
  ];

  protected readonly currentPhotoIndex10 = signal(0);

  protected prevPhoto10() {
    if (this.currentPhotoIndex10() > 0) {
      this.currentPhotoIndex10.update((i) => i - 1);
    }
  }

  protected nextPhoto10() {
    if (this.currentPhotoIndex10() < this.photos10.length - 1) {
      this.currentPhotoIndex10.update((i) => i + 1);
    }
  }

  //ZADANIE11
  protected readonly photos11 = [
    'https://picsum.photos/id/10/400/250',
    'https://picsum.photos/id/20/400/250',
    'https://picsum.photos/id/30/400/250',
  ];

  protected readonly currentPhotoIndex11 = signal(0);

  protected prevPhoto11() {
    if (this.currentPhotoIndex11() > 0) {
      this.currentPhotoIndex11.update((i) => i - 1);
    }
  }

  protected nextPhoto11() {
    if (this.currentPhotoIndex11() < this.photos11.length - 1) {
      this.currentPhotoIndex11.update((i) => i + 1);
    }
  }

  //ZADANIE12
  protected readonly stars12 = [1, 2, 3, 4, 5];
  protected readonly rating12 = signal(0);

  protected rate12(value: number) {
    this.rating12.set(value);
  }

  //ZADANIE13
  protected readonly celsiusInput13 = signal('');

  protected readonly fahrenheitResult13 = computed(() => {
    const raw = this.celsiusInput13().trim();
    if (raw === '') {
      return 'Wprowadź temperaturę w stopniach Celsjusza.';
    }
    const celsius = Number(raw);
    if (Number.isNaN(celsius)) {
      return 'Wprowadzona wartość nie jest liczbą.';
    }
    const fahrenheit = (celsius * 9) / 5 + 32;
    return `${fahrenheit.toFixed(2)} °F`;
  });

  protected onCelsiusInput13(event: Event) {
    const input = event.target as HTMLInputElement;
    this.celsiusInput13.set(input.value);
  }
}
