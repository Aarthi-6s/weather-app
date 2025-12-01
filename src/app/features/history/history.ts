import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HistoryService, HistoryEntry } from '../../core/services/history';
import { CardModule } from 'primeng/card';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-history',
  standalone: true,
  imports: [CommonModule, CardModule, ButtonModule],
  templateUrl: './history.html',
  styleUrls: ['./history.css']
})
export class HistoryComponent implements OnInit {
  private history = inject(HistoryService);

  // 🔹 Explicitly type items
  items: HistoryEntry[] = [];

  ngOnInit(): void {
    this.items = this.history.list();
  }

  clear() {
    this.history.clear();
    this.items = [];
  }
}
