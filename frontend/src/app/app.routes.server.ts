import { RenderMode, ServerRoute } from '@angular/ssr';

/**
 * Content is served from the API, so pages are rendered on the server per request
 * (fresh content, SEO-friendly). Switch individual static routes to RenderMode.Prerender as needed.
 */
export const serverRoutes: ServerRoute[] = [
  {
    path: '**',
    renderMode: RenderMode.Server,
  },
];
