import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardResponse } from '../../../core/models/dashboard';
import { DashboardService } from '../../../core/services/dashboard';
import { RouterModule } from '@angular/router';
import { Partenaire } from '../../../core/models/dashboard';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  imports: [CommonModule, RouterModule]
})
export class DashboardComponent implements OnInit {

  dashboard!: DashboardResponse;
  loading = true;

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  private loadDashboard(): void {
    this.dashboardService.getDashboard().subscribe({
      next: (data) => {
        this.dashboard = data;
        this.loading = false;
      },
      error: (error) => {
        console.error('Erreur Dashboard API', error);
        this.loading = false;
      }
    });
  }
   statutColor(statut: string) {
    switch (statut) {
      case 'commandee': return 'bg-yellow-500/20 text-yellow-400';
      case 'recue_partiellement': return 'bg-blue-500/20 text-blue-400';
      case 'recue_totalement': return 'bg-green-500/20 text-green-400';
      case 'en_retard': return 'bg-red-500/20 text-red-400';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  }
}
