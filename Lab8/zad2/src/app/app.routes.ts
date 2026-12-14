import { Routes } from '@angular/router';
import { PageList } from './components/page-list/page-list';
import { PageForm } from './components/page-form/page-form';
import { PageDetails } from './components/page-details/page-details';
import { PageRemove } from './components/page-remove/page-remove';
import { pageExistsGuard } from './guards/page-exists-guard';
import { canLeaveGuard } from './guards/can-leave-guard';

export const routes: Routes = [
    { path: "", redirectTo: "pages", pathMatch: "full" },
    { path: "add", component: PageForm, canDeactivate: [canLeaveGuard] },
    {
        path: "pages", component: PageList, children: [
            { path: ":id/details", component: PageDetails },
            { path: ":id/remove", component: PageRemove, canActivate: [pageExistsGuard] }
        ]
    }
];