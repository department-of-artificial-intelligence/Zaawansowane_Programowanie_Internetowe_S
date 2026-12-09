import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PagesService } from '../zadanie2/pages.service';

// Zadanie 6 – funkcyjny guard CanActivate dla trasy /zadanie2/pages/:id/remove.
// Jeśli w usłudze nie ma strony o podanym :id, nie wpuszczamy na trasę usuwania
// i wracamy do listy stron (Router.navigateByUrl).
export const pageExistsGuard: CanActivateFn = route => {
  const pagesService = inject(PagesService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));
  if (pagesService.get(id)) {
    return true;
  }
  router.navigateByUrl('/zadanie2/pages');
  return false;
};
