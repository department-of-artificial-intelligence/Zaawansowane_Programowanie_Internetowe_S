import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Contact } from './contact/contact';
import { PageList } from './page-list/page-list';
import { PageAdd } from './page-add/page-add';
import { PageDetails } from './page-details/page-details';
import { PageRemove } from './page-remove/page-remove';

export const routes: Routes = [
  { path: '', component: PageList },
  { path: 'pages', component: PageList },
  { path: 'add', component: PageAdd },
  { path: 'pages/:id/details', component: PageDetails },
  { path: 'pages/:id/remove', component: PageRemove },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'contact', component: Contact },
  { path: '**', redirectTo: '' }
];
