import { CanDeactivateFn } from '@angular/router';
import { PageAdd } from '../components/pages/page-add/page-add';

export const canLeaveGuard: CanDeactivateFn<PageAdd> = (component) => {
  return component.shouldDialogBeShown() ? component.showDialog() : true;
};
