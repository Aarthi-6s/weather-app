import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { fetchWeatherApi } from 'openmeteo';

@Injectable({
  providedIn: 'root'
})
export class WeatherService {

  private http = inject(HttpClient);

  async getWeather(latitude: number, longitude: number) {
    const params = {
      latitude,
      longitude,
      hourly: "temperature_2m,relative_humidity_2m,windspeed_10m",
      current: "temperature_2m,wind_speed_10m,wind_direction_10m"
    };

    const url = "https://api.open-meteo.com/v1/forecast";

    // Open-Meteo SDK call
    const responses = await fetchWeatherApi(url, params);
    const response = responses[0];

    const hourly = response.hourly()!;
    const current = response.current()!;

    // Prepare formatted weather data
    return {
      location: {
        lat: response.latitude(),
        lon: response.longitude(),
        elevation: response.elevation(),
      },
      current: {
        temperature: current.variables(0)!.value(),
        windSpeed: current.variables(1)!.value(),
        windDirection: current.variables(2)!.value(),
      },
      hourly: {
        temperature: hourly.variables(0)!.valuesArray(),
        humidity: hourly.variables(1)!.valuesArray(),
        windspeed: hourly.variables(2)!.valuesArray(),
      }
    };
  }
}
