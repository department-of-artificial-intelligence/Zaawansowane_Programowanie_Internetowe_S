import { Component } from '@angular/core';
import { Miniatury } from './miniatury/miniatury';
import { Podglad } from './podglad/podglad';

@Component({
  selector: 'app-zad17',
  imports: [Miniatury, Podglad],
  template: `
    <div class="row g-3">
      <div class="col-6"><app-miniatury /></div>
      <div class="col-6"><app-podglad /></div>
    </div>
  `,
})
export class Zad17 {}
