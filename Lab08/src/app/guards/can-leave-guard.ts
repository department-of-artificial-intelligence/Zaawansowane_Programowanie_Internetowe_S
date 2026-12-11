import { CanDeactivateFn } from '@angular/router';
import { AddPage } from '../components/add-page/add-page';

export const canLeaveGuard: CanDeactivateFn<AddPage> = (component) => {
  return component.shouldDialogBeShown()
    ? component.showDialog()
    : true;
};