import { Component } from '@angular/core';
import { Task01 } from './task01/task01';
import { Task02 } from './task02/task02';
import { Task03 } from './task03/task03';
import { Task04 } from './task04/task04';
import { Task05 } from './task05/task05';
import { Task06 } from './task06/task06';
import { Task07 } from './task07/task07';
import { Task08 } from './task08/task08';
import { Task09 } from './task09/task09';
import { Task10 } from './task10/task10';
import { Task14 } from './task14/task14';
import { Task15 } from './task15/task15';
import { Task16 } from './task16/task16';
import { Task17 } from './task17/task17';
import { Task21 } from './task21/task21';
import { Task23 } from './task23/task23';
import { ContactsList } from './components/contacts-list/contacts-list';

@Component({
  selector: 'app-root',
  imports: [Task01, Task02, Task03, Task04, Task05, Task06, Task07, Task08, Task09, Task10, Task14, Task15, Task16, Task17, Task21, Task23, ContactsList],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
