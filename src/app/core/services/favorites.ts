import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

export interface FavoriteEntry {
  id?: string;
  label?: string;
  lat: number;
  lon: number;
  savedAt: string; // ISO string
  snapshot?: { temperature?: number }; // small weather snapshot
}

@Injectable({
  providedIn: 'root'
})
export class FavoritesService {
  private http = inject(HttpClient);
  private baseUrl = '/api/favorites'; // mock or backend proxy

  /** Add a new favorite (backend or localStorage fallback) */
  async addFavorite(entry: FavoriteEntry): Promise<FavoriteEntry> {
    try {
      const resp$ = this.http.post<FavoriteEntry>(this.baseUrl, entry);
      return await firstValueFrom(resp$);
    } catch {
      const list = this.getLocalList();
      const newEntry = { ...entry, id: this.makeId(), savedAt: new Date().toISOString() };
      list.unshift(newEntry);
      localStorage.setItem('favorites', JSON.stringify(list));
      return newEntry;
    }
  }

  /** Get all favorites */
  async listFavorites(): Promise<FavoriteEntry[]> {
    try {
      const resp$ = this.http.get<FavoriteEntry[]>(this.baseUrl);
      return await firstValueFrom(resp$);
    } catch {
      return this.getLocalList();
    }
  }

  /** Delete favorite by ID */
  async deleteFavorite(id: string): Promise<void> {
    try {
      await firstValueFrom(this.http.delete<void>(`${this.baseUrl}/${id}`));
    } catch {
      const list = this.getLocalList().filter(f => f.id !== id);
      localStorage.setItem('favorites', JSON.stringify(list));
    }
  }

  /** Check if a location is already a favorite */
  isFavorite(lat: number, lon: number): boolean {
    return this.getLocalList().some(f => f.lat === lat && f.lon === lon);
  }

  /** Remove a favorite by coordinates */
  removeFavorite(lat: number, lon: number) {
    const list = this.getLocalList().filter(f => !(f.lat === lat && f.lon === lon));
    localStorage.setItem('favorites', JSON.stringify(list));
  }

  /** Helper: get list from localStorage */
  private getLocalList(): FavoriteEntry[] {
    const raw = localStorage.getItem('favorites');
    return raw ? JSON.parse(raw) : [];
  }

  /** Helper: generate random ID */
  private makeId(): string {
    return Math.random().toString(36).slice(2, 10);
  }
}
