import { Routes } from '@angular/router';
import { PageList } from './components/page-list/page-list';
import { AddPage } from './components/add-page/add-page';
import { PageDetails } from './components/page-details/page-details';
import { RemovePage } from './components/remove-page/remove-page';
import { EditPage } from './components/edit-page/edit-page';
import { pageExistsGuard } from './guards/page-exists-guard';
import { canLeaveGuard } from './guards/can-leave-guard';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'pages', pathMatch: 'full' },
  { path: 'add', component: AddPage, canDeactivate: [canLeaveGuard] },
  {
    path: 'pages', component: PageList, children: [
      { path: ':id/details', component: PageDetails },
      { path: ':id/edit', component: EditPage },
      { path: ':id/remove', component: RemovePage, canActivate: [pageExistsGuard] },
    ]
  },
  { path: '**', component: NotFound },   // zawsze NA KOŃCU!
];
