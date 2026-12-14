import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-details',
  imports: [],
  templateUrl: './page-details.html',
  styleUrl: './page-details.css'
})
export class PageDetails {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private pageService = inject(PageService);

    private id = toSignal(
        this.route.paramMap.pipe(map(params => Number(params.get('id')))),
        { initialValue: 0 }
    );

    protected page = computed(() => this.pageService.findById(this.id()));

    protected close() {
        this.router.navigateByUrl('/pages');
    }
}