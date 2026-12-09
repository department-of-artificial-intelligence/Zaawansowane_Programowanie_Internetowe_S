import { CanDeactivateFn } from '@angular/router';
import { PageForm } from '../zadanie2/page-form/page-form';

// Zadanie 7 – guard CanDeactivate dla formularza dodawania strony (/zadanie2/add).
// Gdy formularz ma niezapisane zmiany, pokazuje okno dialogowe i czeka (Promise) na decyzję użytkownika.
// Działa dla każdego sposobu opuszczenia trasy: przycisk Anuluj, menu, odnośnik, przycisk "wstecz".
export const canLeaveGuard: CanDeactivateFn<PageForm> = component => {
  return component.shouldDialogBeShown() ? component.showDialog() : true;
};
