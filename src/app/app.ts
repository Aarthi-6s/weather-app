import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MainLayoutComponent } from './layout/main-layout/main-layout';
// import { MapComponent } from './features/map/map';
// import {WeatherPanelComponent} from "./features/weather-panel/weather-panel";
// import { FavoritesComponent } from './features/favorites/favorites';
// import { HistoryComponent } from './features/history/history';
import './app.css';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('weather-map-app');
}
