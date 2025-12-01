import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MapComponent } from '../map/map';
import { WeatherPanelComponent } from '../weather-panel/weather-panel';

@Component({
  selector: 'app-weather-page',
  standalone: true,
  imports: [CommonModule, MapComponent, WeatherPanelComponent],
  templateUrl: './weather-page.html',
  styleUrls: ['./weather-page.css']
})
export class WeatherPageComponent {}
