import { Component } from '@angular/core';
import { ContactsList } from './components/contacts-list/contacts-list';
import { Zad01 } from './zad01/zad01';
import { Zad02 } from './zad02/zad02';

@Component({
  selector: 'app-root',
  imports: [ContactsList, Zad01, Zad02],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}