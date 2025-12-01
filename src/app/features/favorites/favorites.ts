import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FavoritesService, FavoriteEntry } from '../../core/services/favorites';
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule, ButtonModule, CardModule],
  templateUrl: './favorites.html',
  styleUrls: ['./favorites.css']
})
export class FavoritesComponent implements OnInit {
  favorites: FavoriteEntry[] = [];
  loading = false;
  error = '';

  private favService = inject(FavoritesService);

  async ngOnInit() {
    await this.reload();
  }

  async reload() {
    this.loading = true;
    try {
      this.favorites = await this.favService.listFavorites();
    } catch (err) {
      console.error(err);
      this.error = 'Failed to load favorites';
    } finally {
      this.loading = false;
    }
  }

  async remove(id?: string) {
    if (!id) return;
    await this.favService.deleteFavorite(id);
    await this.reload();
  }
}
