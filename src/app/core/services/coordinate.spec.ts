import { TestBed } from '@angular/core/testing';
import { CoordinateService } from './coordinate';

describe('CoordinateService', () => {
  let service: CoordinateService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CoordinateService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should emit coordinates', (done) => {
    const testLat = 10;
    const testLng = 20;

    service.coordinates$.subscribe((coords) => {
      expect(coords).toEqual({ lat: testLat, lng: testLng });
      done(); // signals async test completion
    });

    service.sendCoordinates(testLat, testLng);
  });
});
