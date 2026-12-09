import { CanDeactivateFn } from '@angular/router';
import { AddPage } from '../components/add-page/add-page';

// Zadanie 7: pyta o potwierdzenie przy opuszczaniu formularza
export const canLeaveGuard: CanDeactivateFn<AddPage> = (component) => {
  return component.shouldDialogBeShown()
    ? component.showDialog()
    : true;
};
