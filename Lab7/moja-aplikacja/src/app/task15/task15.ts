import { Component, inject } from '@angular/core';
import { CounterService } from '../services/counter.service';
import { CounterButtons } from './counter-buttons';
import { CounterDisplay } from './counter-display';

@Component({
  selector: 'app-task15',
  imports: [CounterButtons, CounterDisplay],
  providers: [CounterService],
  templateUrl: './task15.html',
})
export class Task15 {}
