import { TestBed } from '@angular/core/testing';
import { HistoryService, HistoryEntry } from './history';

describe('HistoryService', () => {
  let service: HistoryService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(HistoryService);

    // Clear localStorage before each test
    localStorage.clear();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should push and list history entries', () => {
    const entry: HistoryEntry = { lat: 10, lon: 20, timestamp: new Date().toISOString() };
    service.push(entry);

    const list = service.list();
    expect(list.length).toBe(1);
    expect(list[0].lat).toBe(10);
    expect(list[0].lon).toBe(20);
  });

  it('should clear history', () => {
    const entry: HistoryEntry = { lat: 1, lon: 2, timestamp: new Date().toISOString() };
    service.push(entry);

    service.clear();
    expect(service.list().length).toBe(0);
  });

  it('should not exceed maxEntries', () => {
    for (let i = 0; i < service.maxEntries + 10; i++) {
      service.push({ lat: i, lon: i, timestamp: new Date().toISOString() });
    }
    const list = service.list();
    expect(list.length).toBe(service.maxEntries);
  });
});
