import { Routes } from '@angular/router';

export const rute: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./stranice/pocetna/pocetna.component').then(m => m.PocetnaComponent)
  },
  {
    path: 'igracke',
    loadComponent: () =>
      import('./stranice/igracke/igracke.component').then(m => m.IgrackeComponent)
  },
  {
    path: 'igracke/:id',
    loadComponent: () =>
      import('./stranice/detalji-igracke/detalji-igracke.component').then(m => m.DetaljiIgrackeComponent)
  },
  {
    path: 'korpa',
    loadComponent: () =>
      import('./stranice/korpa/korpa.component').then(m => m.KorpaComponent)
  },
  {
    path: 'prijava',
    loadComponent: () =>
      import('./stranice/prijava/prijava.component').then(m => m.PrijavaComponent)
  },
  {
    path: 'registracija',
    loadComponent: () =>
      import('./stranice/registracija/registracija.component').then(m => m.RegistracijaComponent)
  },
  {
    path: 'profil',
    loadComponent: () =>
      import('./stranice/profil/profil.component').then(m => m.ProfilComponent)
  },
  {
    path: '**',
    redirectTo: ''
  }
];
