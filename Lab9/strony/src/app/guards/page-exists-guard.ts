import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { PageService } from '../services/page';

// Wpuszcza na trasę usuwania tylko wtedy, gdy strona o danym id istnieje
export const pageExistsGuard: CanActivateFn = (route) => {
  const pageService = inject(PageService);
  const router = inject(Router);

  const id = Number(route.paramMap.get('id'));   // parametr :id z adresu

  if (pageService.findById(id)) {
    return true;                                  // strona jest – wpuść
  }

  router.navigateByUrl('/pages');                 // brak strony – wróć do listy
  return false;                                   // i zablokuj wejście
};
