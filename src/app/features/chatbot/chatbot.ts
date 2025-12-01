import { Component, ElementRef, ViewChild, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ButtonModule } from 'primeng/button';
import * as echarts from 'echarts';

import { FavoritesService } from '../../core/services/favorites';
import { HistoryService } from '../../core/services/history';

@Component({
  selector: 'app-chatbot',
  standalone: true,
  imports: [CommonModule, FormsModule, ButtonModule],
  templateUrl: './chatbot.html',
  styleUrls: ['./chatbot.css']
})
export class ChatbotComponent {

  open = false;
  input = '';

  messages: {
    sender: 'user' | 'bot';
    text?: string;
    type: 'text' | 'favorites-chart' | 'history-chart';
  }[] = [];

  @ViewChild('scrollContainer') scrollContainer?: ElementRef;

  private favorites = inject(FavoritesService);
  private history = inject(HistoryService);

  toggleChat() {
    this.open = !this.open;

    if (this.open && this.messages.length === 0) {
      this.bot("Hello! 👋 I can help with weather, favorites & history.");
      this.bot("Try: save 12.9, 80.2 | favorites | history");
    }
  }

  scrollBottom() {
    setTimeout(() => {
      if (this.scrollContainer)
        this.scrollContainer.nativeElement.scrollTop =
          this.scrollContainer.nativeElement.scrollHeight;
    });
  }

  user(text: string) {
    this.messages.push({ sender: "user", text, type: "text" });
    this.scrollBottom();
  }

  bot(text: string) {
    this.messages.push({ sender: "bot", text, type: "text" });
    this.scrollBottom();
  }

  async sendMessage() {
    const msg = this.input.trim();
    if (!msg) return;

    this.user(msg);
    this.input = '';

    const lower = msg.toLowerCase();

    /* BASIC GREETINGS */
    if (["hi", "hello", "hey"].includes(lower)) {
      this.bot("Hi! 😊 How can I help you?");
      return;
    }

    /* SAVE LOCATION */
    if (msg.startsWith("save")) {
      await this.handleSave(msg);
      return;
    }

    /* SHOW FAVORITES */
    if (lower === "favorites") {
      await this.showFavorites();
      return;
    }

    /* SHOW HISTORY */
    if (lower === "history") {
      this.showHistory();
      return;
    }

    this.bot("Sorry, I didn’t understand that 🤔");
  }

  /* ---------------- SAVE ---------------- */
  async handleSave(message: string) {
    try {
      const parts = message.replace("save", "").trim().split(",");
      if (parts.length !== 2) return this.bot("Format: save lat, lon");

      const lat = parseFloat(parts[0]);
      const lon = parseFloat(parts[1]);

      await this.favorites.addFavorite({
        lat,
        lon,
        label: `(${lat.toFixed(2)}, ${lon.toFixed(2)})`,
        savedAt: new Date().toISOString(),
        snapshot: { temperature: 24 + Math.random() * 6 }
      });

      this.bot("Saved to favorites ✅");
      await this.renderFavoritesChart();
    } catch {
      this.bot("Failed to save ❌");
    }
  }

  /* ---------------- FAVORITES ---------------- */
  async showFavorites() {
    const list = await this.favorites.listFavorites();
    if (list.length === 0) return this.bot("No favorites yet.");

    this.bot(`You have ${list.length} favorites.`);
    await this.renderFavoritesChart();
  }

  async renderFavoritesChart() {
    this.messages.push({ sender: "bot", type: "favorites-chart" });
    this.scrollBottom();

    setTimeout(async () => {
      const fav = await this.favorites.listFavorites();
      const el = document.getElementById("favoritesChart")!;
      const chart = echarts.init(el);

      chart.setOption({
        title: { text: "Favorites Temperature Snapshot" },
        xAxis: {
          type: "category",
          data: fav.map(f => f.label)
        },
        yAxis: { type: "value" },
        series: [
          {
            type: "bar",
            data: fav.map(f => f.snapshot?.temperature ?? 0)
          }
        ]
      });
    }, 200);
  }

  /* ---------------- HISTORY ---------------- */
  showHistory() {
    const list = this.history.list();
    if (list.length === 0) {
      this.bot("History is empty.");
      return;
    }

    this.bot(`History has ${list.length} entries.`);
    this.renderHistoryChart();
  }

  renderHistoryChart() {
    this.messages.push({ sender: "bot", type: "history-chart" });
    this.scrollBottom();

    setTimeout(() => {
      const list = this.history.list();
      const el = document.getElementById("historyChart")!;
      const chart = echarts.init(el);

      chart.setOption({
        title: { text: "History Locations" },
        xAxis: {
          type: 'category',
          data: list.map(h => new Date(h.timestamp).toLocaleTimeString())
        },
        yAxis: { type: "value" },
        series: [
          { type: "line", name: "Lat", data: list.map(h => h.lat) },
          { type: "line", name: "Lon", data: list.map(h => h.lon) }
        ]
      });
    }, 200);
  }
}
