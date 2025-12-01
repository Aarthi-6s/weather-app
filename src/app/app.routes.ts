import { Routes } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { MapComponent } from './features/map/map';
import { FavoritesComponent } from './features/favorites/favorites';
import { HistoryComponent } from './features/history/history';

export const routes: Routes = [
  {
  path: '',
  component: MainLayoutComponent,
  children: [
    {
      path: 'weather',
      loadComponent: () =>
        import('./features/weather-page/weather-page')
          .then(m => m.WeatherPageComponent)
    },
    {
      path: '',
      redirectTo: 'weather',
      pathMatch: 'full'
    },
    { path: '', component: MapComponent },
      { path: 'favorites', component: FavoritesComponent },
      { path: 'history', component: HistoryComponent }
  ]
}
];
