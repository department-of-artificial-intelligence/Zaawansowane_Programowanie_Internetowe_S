import { Component, input, output } from '@angular/core';

// Okno dialogowe w stylu Bootstrapa (jak w kodzie 7.30), wyświetlane przez rodzica za pomocą @if
@Component({
  selector: 'app-confirm-dialog',
  imports: [],
  templateUrl: './confirm-dialog.html',
})
export class ConfirmDialog {
  title = input.required<string>();
  message = input.required<string>();
  confirmed = output<void>();
  cancelled = output<void>();
}
