import { Routes } from '@angular/router';
import { Zadanie1 } from './zadania/zadanie1/zadanie1';
import { Home } from './zadania/zadanie1/home/home';
import { About } from './zadania/zadanie1/about/about';
import { Contact } from './zadania/zadanie1/contact/contact';
import { Zadanie2 } from './zadania/zadanie2/zadanie2';
import { PageList } from './zadania/zadanie2/page-list/page-list';
import { PageForm } from './zadania/zadanie2/page-form/page-form';
import { PageDetails } from './zadania/zadanie2/page-details/page-details';
import { PageRemove } from './zadania/zadanie2/page-remove/page-remove';
import { Zadanie3 } from './zadania/zadanie3/zadanie3';
import { PhotoHint } from './zadania/zadanie3/photo-hint/photo-hint';
import { PhotoView } from './zadania/zadanie3/photo-view/photo-view';
import { ContactsList } from './zadania/zadanie4/contacts-list/contacts-list';
import { ContactDetails } from './zadania/zadanie4/contact-details/contact-details';
import { ContactForm } from './zadania/zadanie4/contact-form/contact-form';
import { ContactRemove } from './zadania/zadanie4/contact-remove/contact-remove';
import { Zadanie5 } from './zadania/zadanie5/zadanie5';
import { PageDetails as Z5PageDetails } from './zadania/zadanie5/page-details/page-details';
import { pageExistsGuard } from './zadania/zadanie6/page-exists.guard';
import { canLeaveGuard } from './zadania/zadanie7/can-leave.guard';
import { NotFound } from './zadania/zadanie8/not-found';

// Każde zadanie ma własny prefiks (/zadanie1 … /zadanie5),
// a adresy z treści zadań są jego trasami podrzędnymi (children).
export const routes: Routes = [
  // po uruchomieniu aplikacji: komponent główny zadania 1, a w nim komponent home
  { path: '', redirectTo: 'zadanie1', pathMatch: 'full' },

  // Zadanie 1: /zadanie1/home, /zadanie1/about, /zadanie1/contact
  {
    path: 'zadanie1',
    component: Zadanie1,
    children: [
      { path: '', redirectTo: 'home', pathMatch: 'full' },
      { path: 'home', component: Home },
      { path: 'about', component: About },
      { path: 'contact', component: Contact },
    ],
  },

  // Zadanie 2: lista stron, formularz dodawania, szczegóły i usuwanie
  {
    path: 'zadanie2',
    component: Zadanie2,
    children: [
      { path: '', component: PageList, pathMatch: 'full' },
      { path: 'add', component: PageForm, canDeactivate: [canLeaveGuard] }, // zadanie 7
      { path: 'pages', component: PageList },
      { path: 'pages/:id/details', component: PageDetails },
      { path: 'pages/:id/remove', component: PageRemove, canActivate: [pageExistsGuard] }, // zadanie 6
    ],
  },

  // Zadanie 3: galeria – /zadanie3 (bez wybranego zdjęcia), /zadanie3/photos/:id (wybrane zdjęcie)
  {
    path: 'zadanie3',
    component: Zadanie3,
    children: [
      { path: '', component: PhotoHint, pathMatch: 'full' },
      { path: 'photos/:id', component: PhotoView },
    ],
  },

  // Zadanie 4: Kontakty – szczegóły, dodawanie, edycja i usuwanie jako trasy podrzędne listy
  { path: 'zadanie4', redirectTo: 'zadanie4/contacts', pathMatch: 'full' },
  { path: 'zadanie4/create', redirectTo: 'zadanie4/contacts/create' },
  {
    path: 'zadanie4/contacts',
    component: ContactsList,
    children: [
      // 'create' przed ':id' – inaczej "create" zostałoby potraktowane jako identyfikator
      { path: 'create', component: ContactForm },
      { path: ':id', component: ContactDetails },
      { path: ':id/edit', component: ContactForm },
      { path: ':id/remove', component: ContactRemove },
    ],
  },

  // Zadanie 5: szczegóły strony – :id trafia do input() dzięki withComponentInputBinding()
  {
    path: 'zadanie5',
    component: Zadanie5,
    children: [{ path: 'pages/:id/details', component: Z5PageDetails }],
  },

  // Zadanie 8: każdy nieznany adres – musi być ostatnią trasą, bo router sprawdza trasy po kolei
  { path: '**', component: NotFound },
];
