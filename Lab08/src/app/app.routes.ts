import { Routes } from '@angular/router';
import { Home } from './components/home/home';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { PageList } from './components/pages/page-list/page-list';
import { PageAdd } from './components/pages/page-add/page-add';
import { PageDetails } from './components/pages/page-details/page-details';
import { PageEdit } from './components/pages/page-edit/page-edit';
import { PageRemove } from './components/pages/page-remove/page-remove';
import { ContactList } from './components/contacts/contact-list/contact-list';
import { ContactDetails } from './components/contacts/contact-details/contact-details';
import { ContactCreate } from './components/contacts/contact-create/contact-create';
import { ContactEdit } from './components/contacts/contact-edit/contact-edit';
import { ContactDelete } from './components/contacts/contact-delete/contact-delete';
import { pageExistsGuard } from './guards/page-exists-guard';
import { canLeaveGuard } from './guards/can-leave-guard';
import { NotFound } from './components/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'pages', pathMatch: 'full' },
  { path: 'add', redirectTo: 'pages/add', pathMatch: 'full' },
  {
    path: 'pages',
    component: PageList,
    children: [
      {
        path: 'add',
        component: PageAdd,
        canDeactivate: [canLeaveGuard],
      },
      { path: ':id/details', component: PageDetails },
      { path: ':id/edit', component: PageEdit },
      {
        path: ':id/remove',
        component: PageRemove,
        canActivate: [pageExistsGuard],
      },
    ],
  },
  {
    path: 'contacts',
    component: ContactList,
    children: [
      { path: 'create', component: ContactCreate },
      { path: ':id', component: ContactDetails },
      { path: ':id/edit', component: ContactEdit },
      { path: ':id/delete', component: ContactDelete },
    ],
  },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', component: NotFound },
];
