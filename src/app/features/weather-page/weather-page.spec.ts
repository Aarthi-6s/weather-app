import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherPageComponent } from './weather-page';
import { MapComponent } from '../map/map';
import { WeatherPanelComponent } from '../weather-panel/weather-panel';
import { HttpClientTestingModule } from '@angular/common/http/testing';

describe('WeatherPageComponent', () => {
  let component: WeatherPageComponent;
  let fixture: ComponentFixture<WeatherPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        WeatherPageComponent,
        MapComponent,
        WeatherPanelComponent,
        HttpClientTestingModule // <-- add this
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create the component', () => {
    expect(component).toBeTruthy();
  });
});
