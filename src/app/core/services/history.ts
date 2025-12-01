import { Injectable } from '@angular/core';

export interface HistoryEntry {
  id?: string;
  lat: number;
  lon: number;
  timestamp: string; // ISO
  weatherSnapshot?: any;
}

@Injectable({
  providedIn: 'root'
})
export class HistoryService {
  private storageKey = 'weather_history_v1';
  maxEntries = 100;

  push(entry: HistoryEntry) {
    const list = this.listSync();
    const item = { ...entry, id: Math.random().toString(36).slice(2,10), timestamp: new Date().toISOString() };
    list.unshift(item);
    if (list.length > this.maxEntries) list.splice(this.maxEntries);
    localStorage.setItem(this.storageKey, JSON.stringify(list));
  }

  list(): HistoryEntry[] {
    return this.listSync();
  }

  clear() {
    localStorage.removeItem(this.storageKey);
  }

  private listSync(): HistoryEntry[] {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? JSON.parse(raw) : [];
  }
}
