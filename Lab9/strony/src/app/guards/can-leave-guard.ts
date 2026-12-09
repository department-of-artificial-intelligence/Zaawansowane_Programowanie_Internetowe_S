import { CanDeactivateFn } from '@angular/router';
import { AddPage } from '../components/add-page/add-page';

// Pyta o zgodę, zanim użytkownik opuści formularz z niezapisanymi zmianami
export const canLeaveGuard: CanDeactivateFn<AddPage> = (component) => {
  return component.shouldDialogBeShown()
    ? component.showDialog()   // Promise<boolean> – czekamy na decyzję
    : true;                    // nic nie zmieniono – można wyjść
};
