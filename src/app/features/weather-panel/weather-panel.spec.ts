import { ComponentFixture, TestBed } from '@angular/core/testing';
import { WeatherPanelComponent } from './weather-panel';
import { CoordinateService } from '../../core/services/coordinate';
import { WeatherService } from '../../core/services/weather';
import { FavoritesService } from '../../core/services/favorites';
import { HistoryService } from '../../core/services/history';
import { of } from 'rxjs';

describe('WeatherPanelComponent', () => {
  let component: WeatherPanelComponent;
  let fixture: ComponentFixture<WeatherPanelComponent>;

  // Mock services
  let coordServiceMock: any;
  let weatherServiceMock: any;
  let favServiceMock: any;
  let historyServiceMock: any;

  beforeEach(async () => {
    coordServiceMock = {
      coordinates$: of({ lat: 10, lng: 20 })
    };

    weatherServiceMock = {
      getWeather: jasmine.createSpy('getWeather').and.resolveTo({
        location: { lat: 10, lon: 20 },
        current: { temp: 30 }
      })
    };

    favServiceMock = {
      isFavorite: jasmine.createSpy('isFavorite').and.returnValue(false),
      addFavorite: jasmine.createSpy('addFavorite'),
      removeFavorite: jasmine.createSpy('removeFavorite')
    };

    historyServiceMock = {
      push: jasmine.createSpy('push')
    };

    await TestBed.configureTestingModule({
      imports: [WeatherPanelComponent],
      providers: [
        { provide: CoordinateService, useValue: coordServiceMock },
        { provide: WeatherService, useValue: weatherServiceMock },
        { provide: FavoritesService, useValue: favServiceMock },
        { provide: HistoryService, useValue: historyServiceMock }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(WeatherPanelComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create component', () => {
    expect(component).toBeTruthy();
  });

  it('should call loadWeather on ngOnInit when coordinates arrive', async () => {
    expect(weatherServiceMock.getWeather).toHaveBeenCalledWith(10, 20);
  });

  it('should set weather and favorite status after loadWeather', async () => {
    await weatherServiceMock.getWeather.calls.mostRecent().returnValue;

    expect(component.weather).toEqual({
      location: { lat: 10, lon: 20 },
      current: { temp: 30 }
    });

    expect(favServiceMock.isFavorite).toHaveBeenCalledWith(10, 20);
  });

  it('should toggle favorite (add)', () => {
    component.weather = {
      location: { lat: 10, lon: 20 },
      current: {}
    };
    component.isFavorite = false;

    component.toggleFavorite();

    expect(favServiceMock.addFavorite).toHaveBeenCalled();
    expect(component.isFavorite).toBeTrue();
  });

  it('should toggle favorite (remove)', () => {
    component.weather = {
      location: { lat: 10, lon: 20 },
      current: {}
    };
    component.isFavorite = true;

    component.toggleFavorite();

    expect(favServiceMock.removeFavorite).toHaveBeenCalledWith(10, 20);
    expect(component.isFavorite).toBeFalse();
  });

  it('should save weather to history', () => {
    component.weather = {
      location: { lat: 10, lon: 20 },
      current: { temp: 30 }
    };

    component.saveToHistory();

    expect(historyServiceMock.push).toHaveBeenCalled();
  });
});
