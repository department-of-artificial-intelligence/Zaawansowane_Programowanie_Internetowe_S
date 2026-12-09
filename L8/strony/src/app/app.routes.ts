import { Routes } from '@angular/router';
import { PageList } from './components/page-list/page-list';
import { AddPage } from './components/add-page/add-page';
import { PageDetails } from './components/page-details/page-details';
import { EditPage } from './components/edit-page/edit-page';
import { RemovePage } from './components/remove-page/remove-page';
import { NotFound } from './components/not-found/not-found';
import { pageExistsGuard } from './guards/page-exists-guard';
import { canLeaveGuard } from './guards/can-leave-guard';

export const routes: Routes = [
  // Zadanie 2: localhost:4200 -> lista stron
  { path: "", component: PageList, pathMatch: "full" },
  // Zadanie 2: localhost:4200/add -> formularz (Zadanie 7: guard CanDeactivate)
  { path: "add", component: AddPage, canDeactivate: [canLeaveGuard] },
  // Zadanie 2: localhost:4200/pages -> lista stron
  {
    path: "pages", component: PageList, children: [
      // Zadanie 2: /pages/1/details
      { path: ":id/details", component: PageDetails },
      // Zadanie 3 i 4: /pages/1/edit
      { path: ":id/edit", component: EditPage },
      // Zadanie 2: /pages/1/remove (Zadanie 6: guard CanActivate)
      { path: ":id/remove", component: RemovePage, canActivate: [pageExistsGuard] },
    ]
  },
  // Zadanie 8: trasa catch-all - zawsze na koncu!
  { path: "**", component: NotFound }
];
