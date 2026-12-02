import { Component, computed, signal } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  private readonly fullName = 'Jan Kowalski';

  protected readonly task = signal(1);
  protected readonly displayedName = signal('');
  protected readonly largeText = signal(false);
  protected readonly crossedText = signal(false);

  protected readonly links = [
    { name: 'Angular', url: 'https://angular.dev/' },
    { name: 'TypeScript', url: 'https://www.typescriptlang.org/' },
    { name: 'Wikipedia', url: 'https://pl.wikipedia.org/' },
  ];
  protected readonly selectedLinks = signal<string[]>([]);

  protected readonly count = signal(0);

  protected readonly photos = [
    { src: 'images/yosemite.jpg', alt: 'Dolina Yosemite widziana z Tunnel View' },
    { src: 'images/yellowstone.jpg', alt: 'Kolorowe gorące źródło w Yellowstone' },
    { src: 'images/grand-canyon.jpg', alt: 'Wielki Kanion widziany z Mather Point' },
  ];
  protected readonly photoIndex = signal(0);
  protected readonly photo = computed(() => this.photos[this.photoIndex()]);
  protected readonly firstPhoto = computed(() => this.photoIndex() === 0);
  protected readonly lastPhoto = computed(() => this.photoIndex() === this.photos.length - 1);
  protected readonly galleryMessage = signal('');

  protected readonly stars = [1, 2, 3, 4, 5];
  protected readonly rating = signal(0);

  protected readonly celsiusInput = signal('');
  protected readonly temperatureResult = computed(() => {
    const input = this.celsiusInput().trim();

    if (!/^[+-]?(\d+([.,]\d+)?|[.,]\d+)$/.test(input)) {
      return 'Wpisz poprawną liczbę w stopniach Celsjusza.';
    }

    const celsius = Number(input.replace(',', '.'));
    const fahrenheit = celsius * (9 / 5) + 32;

    if (!Number.isFinite(fahrenheit)) {
      return 'Ta liczba jest za duża do przeliczenia.';
    }

    return `${fahrenheit.toLocaleString('pl-PL', { maximumFractionDigits: 2 })} °F`;
  });

  protected chooseTask(value: string) {
    this.task.set(Number(value));
    this.displayedName.set('');
    this.largeText.set(false);
    this.crossedText.set(false);
    this.selectedLinks.set([]);
    this.count.set(0);
    this.photoIndex.set(0);
    this.galleryMessage.set('');
    this.rating.set(0);
    this.celsiusInput.set('');
  }

  protected showName() {
    this.displayedName.set(this.fullName);
  }

  protected changeSize() {
    if (this.task() === 2) {
      this.crossedText.set(false);
    }

    this.largeText.set(this.task() === 4 ? !this.largeText() : true);
  }

  protected changeColor() {
    if (this.task() === 2) {
      this.largeText.set(false);
    }

    this.crossedText.set(this.task() === 4 ? !this.crossedText() : true);
  }

  protected selectLink(event: MouseEvent, url: string) {
    event.preventDefault();

    if (this.task() === 6) {
      this.selectedLinks.set([url]);
      return;
    }

    this.selectedLinks.update((selected) => {
      if (selected.includes(url)) {
        return selected.filter((item) => item !== url);
      }

      return [...selected, url];
    });
  }

  protected changeCount(amount: number) {
    this.count.update((value) => value + amount);
  }

  protected movePhoto(step: number) {
    const index = this.photoIndex() + step;

    if (index < 0) {
      this.galleryMessage.set('To pierwsze zdjęcie. Nie ma wcześniejszego.');
      return;
    }

    if (index >= this.photos.length) {
      this.galleryMessage.set('To ostatnie zdjęcie. Nie ma następnego.');
      return;
    }

    this.photoIndex.set(index);
    this.galleryMessage.set('');
  }

  protected rate(value: number) {
    this.rating.set(value);
  }
}
