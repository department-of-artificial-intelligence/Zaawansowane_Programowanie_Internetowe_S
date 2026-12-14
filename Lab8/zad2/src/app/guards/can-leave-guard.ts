import { CanDeactivateFn } from '@angular/router';
import { PageForm } from '../components/page-form/page-form';

export const canLeaveGuard: CanDeactivateFn<PageForm> = (component) => {
    return component.shouldDialogBeShown()
        ? component.showDialog()
        : true;
};