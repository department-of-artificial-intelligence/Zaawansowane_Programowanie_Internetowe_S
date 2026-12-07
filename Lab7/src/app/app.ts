import { Component } from '@angular/core';
import { ContactsList } from './components/contacts-list/contacts-list';

@Component({
  selector: 'app-root',
  imports: [ContactsList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}