import { Component, computed, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { PHOTOS } from '../../photos';

// Zdjęcie wybrane parametrem trasy – /zadanie3/photos/:id
@Component({
  selector: 'app-z3-photo-view',
  imports: [RouterLink],
  templateUrl: './photo-view.html',
  styleUrl: './photo-view.css',
})
export class PhotoView {
  private readonly route = inject(ActivatedRoute);
  protected readonly count = PHOTOS.length;

  // numer zdjęcia z adresu (liczony od 1)
  protected readonly id = toSignal(this.route.paramMap.pipe(map(params => Number(params.get('id')))), {
    initialValue: 0,
  });
  protected readonly photo = computed(() => PHOTOS[this.id() - 1]);
  // Poprzednie / Następne to zwykłe odnośniki – zawijają się na końcach galerii
  protected readonly previousId = computed(() => ((this.id() - 2 + this.count) % this.count) + 1);
  protected readonly nextId = computed(() => (this.id() % this.count) + 1);
}
