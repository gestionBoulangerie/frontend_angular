// src/app/administration/administration.component.ts
import { Component, OnInit } from '@angular/core';
import { StatistiqueService } from '../services/statistique.service';

@Component({
  selector: 'app-administration',
  templateUrl: './administration.component.html',
  styleUrls: ['./administration.component.css']
})
export class AdministrationComponent implements OnInit {
  stats: any = {};

  constructor(private statistiqueService: StatistiqueService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard() {
    this.statistiqueService.getDashboard().subscribe({
      next: (data) => {
        this.stats = data;
      },
      error: (err) => {
        console.error('Erreur chargement stats', err);
      }
    });
  }
}
