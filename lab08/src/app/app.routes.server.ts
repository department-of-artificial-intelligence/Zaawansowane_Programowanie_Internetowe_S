import { RenderMode, ServerRoute } from '@angular/ssr';

// Trasy z parametrami (:id) nie mogą być prerenderowane bez getPrerenderParams,
// dlatego wszystkie strony renderujemy na serwerze w momencie żądania.
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
