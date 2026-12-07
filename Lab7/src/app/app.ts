import { Component } from '@angular/core';
import { ContactsList } from './components/contacts-list/contacts-list';
import { Zad01 } from './zad01/zad01';
import { Zad02 } from './zad02/zad02';
import { Zad03 } from './zad03/zad03';
import { Zad04 } from './zad04/zad04';

@Component({
  selector: 'app-root',
  imports: [ContactsList, Zad01, Zad02, Zad03, Zad04],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}