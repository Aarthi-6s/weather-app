import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CoordinateService } from '../../core/services/coordinate';
import { WeatherService } from '../../core/services/weather';
import { FavoritesService, FavoriteEntry } from '../../core/services/favorites';
import { HistoryService, HistoryEntry } from '../../core/services/history';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-weather-panel',
  standalone: true,
  imports: [CommonModule, ButtonModule],
  templateUrl: './weather-panel.html',
  styleUrls: ['./weather-panel.css'],
})
export class WeatherPanelComponent implements OnInit {
  weather: any = null;
  loading = false;
  error = '';
  isFavorite = false;

  private coordService = inject(CoordinateService);
  private weatherService = inject(WeatherService);
  private favService = inject(FavoritesService);
  private historyService = inject(HistoryService);

  ngOnInit() {
    this.coordService.coordinates$.subscribe(async (coords) => {
      if (!coords) return;
      await this.loadWeather(coords.lat, coords.lng);
    });
  }

  /** Load weather and update history/favorites check */
  private async loadWeather(lat: number, lon: number) {
    this.weather = null;
    this.loading = true;
    this.error = '';

    try {
      this.weather = await this.weatherService.getWeather(lat, lon);

      /** Check favorites */
      this.isFavorite = this.favService.isFavorite(lat, lon);

    } catch (err) {
      console.error(err);
      this.error = 'Failed to load weather data.';
    }

    this.loading = false;
  }

  /** Add/remove favorite */
  toggleFavorite() {
    if (!this.weather) return;

    const loc: FavoriteEntry = {
      lat: this.weather.location.lat,
      lon: this.weather.location.lon,
      snapshot: this.weather.current,
      savedAt: new Date().toISOString(),
    };

    if (this.isFavorite) {
      this.favService.removeFavorite(loc.lat, loc.lon);
      this.isFavorite = false;
    } else {
      this.favService.addFavorite(loc);
      this.isFavorite = true;
    }
  }

  /** Save current weather to history */
  saveToHistory() {
    if (!this.weather) return;

    const historyEntry: HistoryEntry = {
      lat: this.weather.location.lat,
      lon: this.weather.location.lon,
      weatherSnapshot: this.weather.current,
      timestamp: new Date().toISOString(),
    };

    this.historyService.push(historyEntry);
  }
}
