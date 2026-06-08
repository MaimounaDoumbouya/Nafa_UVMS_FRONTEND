import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { DashboardService } from '../../../core/services/dashboard';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {

  loading = false;

  dashboard: any = {
    stats: {
      total_balance_today: 0,
      total_commandes_today: 0,
      total_receptions_today: 0,
      total_partenaires: 0
    },
    balances: [],
    recent_commandes: [],
    recent_receptions: []
  };

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadDashboard();
  }

  loadDashboard(): void {
    this.loading = true;

    this.dashboardService.getDashboard().subscribe({
      next: (res: any) => {

        this.dashboard = {
          stats: res.stats,
          balances: res.balances ?? [],
          recent_commandes: res.recent_commandes ?? [],
          recent_receptions: res.recent_receptions ?? []
        };

        this.loading = false;
      },
      error: (err) => {
        console.error(err);
        this.loading = false;
      }
    });
  }

  statutColor(statut: string): string {
    switch (statut) {
      case 'actif': return 'bg-green-100 text-green-700';
      case 'annule': return 'bg-red-100 text-red-700';
      default: return 'bg-gray-100 text-gray-600';
    }
  }

  /**
   * TEXTE STATUT
   */
  getStatut(balance: number): string {
    const b = Number(balance);

    if (b === 0) return 'Équilibre';
    if (b > 0) return 'Crédit';
    return 'Dette';
  }

  /**
   * STYLE STATUT
   */
  getStatutClass(balance: number): string {
    const b = Math.round(Number(balance) * 100) / 100;

    if (b === 0) return 'bg-green-100 text-green-700';
    if (b > 0) return 'bg-yellow-100 text-yellow-700';
    return 'bg-red-100 text-red-700';
  }

  

}