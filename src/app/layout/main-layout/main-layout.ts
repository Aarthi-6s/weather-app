import { Component } from '@angular/core';
import { RouterOutlet, Router } from '@angular/router';
import { CommonModule } from '@angular/common';

import { DrawerModule } from 'primeng/drawer';
import { MenubarModule } from 'primeng/menubar';
import { ButtonModule } from 'primeng/button';

// IMPORT CHILD FEATURES
import { ChatbotComponent } from '../../features/chatbot/chatbot';
// import { MapComponent } from '../../features/map/map';
// import { WeatherPanelComponent } from '../../features/weather-panel/weather-panel';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,

    // PrimeNG
    DrawerModule,
    MenubarModule,
    ButtonModule,

    // Feature Components
    ChatbotComponent
    // MapComponent,
    // WeatherPanelComponent
  ],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.css']
})
export class MainLayoutComponent {
  drawerVisible = false;

  constructor(private router: Router) {}

  openDrawer() {
    this.drawerVisible = true;
  }

  navigate(path: string) {
    this.router.navigate([path]);
    this.drawerVisible = false;
  }
}
