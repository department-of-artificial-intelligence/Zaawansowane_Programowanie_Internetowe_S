import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { PageList } from './components/page-list/page-list';
import { AddPage } from './components/add-page/add-page';
import { PageDetails } from './components/page-details/page-details';
import { EditPage } from './components/edit-page/edit-page';
import { RemovePage } from './components/remove-page/remove-page';
import { NotFound } from './components/not-found/not-found';
import { pageExistsGuard } from './guards/page-exists-guard';
import { canLeaveGuard } from './guards/can-leave-guard';

export const routes: Routes = [
  { path: '', redirectTo: 'pages', pathMatch: 'full' },
  { path: 'add', redirectTo: 'pages/add', pathMatch: 'full' },
  {
    path: 'pages',
    component: PageList,
    children: [
      {
        path: 'add',
        component: AddPage,
        canDeactivate: [canLeaveGuard]
      },
      { path: ':id/details', component: PageDetails },
      { path: ':id/edit', component: EditPage },
      {
        path: ':id/remove',
        component: RemovePage,
        canActivate: [pageExistsGuard]
      }
    ]
  },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', component: NotFound }
];