import { Component, inject } from '@angular/core';
import { LinksService } from '../services/links.service';
import { ServiceLinkForm } from './service-link-form';

@Component({
  selector: 'app-task16',
  imports: [ServiceLinkForm],
  providers: [LinksService],
  templateUrl: './task16.html',
})
export class Task16 {
  protected linksService = inject(LinksService);
}
