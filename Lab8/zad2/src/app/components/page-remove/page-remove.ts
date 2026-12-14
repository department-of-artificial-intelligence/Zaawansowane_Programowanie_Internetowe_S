import { Component, computed, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { PageService } from '../../services/page.service';

@Component({
  selector: 'app-page-remove',
  imports: [],
  templateUrl: './page-remove.html',
  styleUrl: './page-remove.css'
})
export class PageRemove {
    private route = inject(ActivatedRoute);
    private router = inject(Router);
    private pageService = inject(PageService);

    private id = toSignal(
        this.route.paramMap.pipe(map(params => Number(params.get('id')))),
        { initialValue: 0 }
    );

    protected page = computed(() => this.pageService.findById(this.id()));

    protected confirm() {
        this.pageService.removePage(this.id());
        this.router.navigateByUrl('/pages');
    }

    protected cancel() {
        this.router.navigateByUrl('/pages');
    }
}