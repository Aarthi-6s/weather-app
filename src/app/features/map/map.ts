import { Component, OnInit } from '@angular/core';
import * as L from 'leaflet';
import { CoordinateService } from '../../core/services/coordinate';

@Component({
  selector: 'app-map',
  standalone: true,
  templateUrl: './map.html',
  styleUrls: ['./map.css']
})
export class MapComponent implements OnInit {

  private map!: L.Map;

  constructor(private coordService: CoordinateService) {}

  ngOnInit(): void {
    this.initMap();
    this.registerMapClick();
  }

  private initMap() {
    this.map = L.map('map').setView([20.5937, 78.9629], 5);

    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png')
      .addTo(this.map);
  }

  private registerMapClick() {
    this.map.on('click', (e: any) => {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;

      console.log("Map clicked:", lat, lng);

      // Send to weather panel
      this.coordService.sendCoordinates(lat, lng);
    });
  }
}
