import { TestBed } from '@angular/core/testing';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { FavoritesService } from './favorites';

describe('FavoritesService', () => {
  let service: FavoritesService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [HttpClientTestingModule], // provides HttpClient
    });
    service = TestBed.inject(FavoritesService);

    localStorage.clear(); // clean state
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
