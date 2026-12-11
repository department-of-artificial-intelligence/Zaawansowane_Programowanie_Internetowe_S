// src/app/guards/page-exists-guard.ts
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PageService } from '../services/page';

export const pageExistsGuard: CanActivateFn = (route) => {
  const pageService = inject(PageService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));
  const page = pageService.findById(id);

  if (page) {
    return true;
  }

  router.navigateByUrl('/pages');
  return false;
};