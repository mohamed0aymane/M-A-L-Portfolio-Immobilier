
import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./features/home/home.component')
        .then(m => m.HomeComponent)
  },
  {
    path: 'about',
    loadComponent: () =>
      import('./features/about/about.component')
        .then(m => m.AboutComponent)
  },
  {
    path: 'properties',
    loadComponent: () =>
      import('./features/properties/pages/properties/properties.component')
        .then(m => m.PropertiesComponent)
  },
  {
    path: 'properties/:id',
    loadComponent: () =>
      import('./features/properties/pages/property-details/property-details.component')
        .then(m => m.PropertyDetailsComponent)
  },
   {
    path: 'projects',
    loadComponent: () =>
      import('./features/projects/pages/projects/projects.component')
        .then(m => m.ProjectsComponent)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./features/contact/contact.component')
        .then(m => m.ContactComponent)
  },

{
  path: 'projects/:slug',
  loadComponent: () =>
    import('./features/projects/pages/project-details/project-details.component')
      .then(m => m.ProjectDetailsComponent)
}
,
  {
    path: '**',
    redirectTo: ''
  }
];
