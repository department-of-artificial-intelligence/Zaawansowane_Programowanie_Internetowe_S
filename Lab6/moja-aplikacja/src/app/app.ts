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
import { Task11 } from './task11/task11';
import { Task12 } from './task12/task12';
import { Task13 } from './task13/task13';

@Component({
  selector: 'app-root',
  imports: [Task01, Task02, Task03, Task04, Task05, Task06, Task07, Task08, Task09, Task10, Task11, Task12, Task13],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
}
