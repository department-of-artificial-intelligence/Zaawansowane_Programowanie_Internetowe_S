import { Routes } from '@angular/router';
import { PageList } from './components/page-list/page-list';
import { AddPage } from './components/add-page/add-page';
import { PageDetails } from './components/page-details/page-details';
import { RemovePage } from './components/remove-page/remove-page';

export const routes: Routes = [
  { path: '', component: PageList, pathMatch: 'full' },
  { path: 'add', component: AddPage },
  { path: 'pages', component: PageList },
  { path: 'pages/:id/details', component: PageDetails },
  { path: 'pages/:id/remove', component: RemovePage }
];