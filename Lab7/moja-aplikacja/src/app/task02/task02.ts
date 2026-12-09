import { Component, signal } from '@angular/core';
import { HidableMessage } from './hidable-message';

@Component({
  selector: 'app-task02',
  imports: [HidableMessage],
  templateUrl: './task02.html',
})
export class Task02 {
  protected isShown = signal(false);
}
