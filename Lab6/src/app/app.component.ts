import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { First } from "./first/first.component"

@Component({
  selector: 'app-root',
  imports: [First],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'lab6';
}
