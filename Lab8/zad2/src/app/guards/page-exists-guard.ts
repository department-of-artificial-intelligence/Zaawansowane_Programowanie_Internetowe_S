import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PageService } from '../services/page.service';

export const pageExistsGuard: CanActivateFn = (route) => {
    const pageService = inject(PageService);
    const router = inject(Router);

    const id = Number(route.paramMap.get('id'));

    if (pageService.findById(id)) {
        return true;
    }

    router.navigateByUrl('/pages');
    return false;
};