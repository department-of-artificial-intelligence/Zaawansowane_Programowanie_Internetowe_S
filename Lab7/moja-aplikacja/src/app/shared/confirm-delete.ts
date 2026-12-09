import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-confirm-delete',
  imports: [],
  templateUrl: './confirm-delete.html',
})
export class ConfirmDelete {
  name = input.required<string>();
  confirmed = output<void>();
  cancelled = output<void>();
}
