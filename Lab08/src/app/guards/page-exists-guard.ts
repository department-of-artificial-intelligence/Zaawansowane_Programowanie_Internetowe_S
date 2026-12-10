import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { Pages } from '../services/pages';

export const pageExistsGuard: CanActivateFn = (route) => {
  const pagesService = inject(Pages);
  const router = inject(Router);

  const rawId = route.paramMap.get('id');
  const id = Number(rawId);

  if (rawId !== null && !Number.isNaN(id) && pagesService.findById(id)) {
    return true;
  }

  router.navigateByUrl('/pages');
  return false;
};
