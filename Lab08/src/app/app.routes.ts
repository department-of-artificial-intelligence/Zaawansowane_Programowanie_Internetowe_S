import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { PageList } from './components/pages/page-list/page-list';
import { PageAdd } from './components/pages/page-add/page-add';
import { PageDetails } from './components/pages/page-details/page-details';
import { PageEdit } from './components/pages/page-edit/page-edit';
import { PageRemove } from './components/pages/page-remove/page-remove';

export const routes: Routes = [
  { path: '', redirectTo: 'pages', pathMatch: 'full' },
  { path: 'add', redirectTo: 'pages/add', pathMatch: 'full' },
  {
    path: 'pages',
    component: PageList,
    children: [
      { path: 'add', component: PageAdd },
      { path: ':id/details', component: PageDetails },
      { path: ':id/edit', component: PageEdit },
      { path: ':id/remove', component: PageRemove },
    ],
  },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: 'pages' },
];
