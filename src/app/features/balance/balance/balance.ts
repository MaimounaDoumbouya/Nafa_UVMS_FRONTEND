import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BalanceService } from '../../../core/services/balance';
import { Balance } from '../../../core/models/balance';

@Component({
  selector: 'app-balance',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './balance.html'
})
export class BalanceComponent implements OnInit {

  balances: Balance[] = [];
  filteredBalances: Balance[] = [];

  loading = false;

  searchTerm: string = '';
  statusFilter: string = '';

  currentPage = 1;
  lastPage = 1;

  startDate: string = '';
  endDate: string = '';

  constructor(private balanceService: BalanceService) {}
  

  ngOnInit(): void {
    this.loadBalances();
  }

  loadBalances(page: number = 1): void {
  this.loading = true;

  this.balanceService.getBalances(page).subscribe({
    next: (res: any) => {

      this.balances = res.data ?? [];
      this.filteredBalances = this.balances;

      this.currentPage = res.current_page;
      this.lastPage = res.last_page;

      this.loading = false;
    },

    error: (err) => {
      console.error('Erreur API balances', err);
      this.loading = false;
    }
  });
}

  /**
   * FILTRAGE GLOBAL
   */
  applyFilters(): void {

    this.filteredBalances = this.balances.filter(b => {

      const matchName =
        b.partenaire?.nom
          ?.toLowerCase()
          .includes(this.searchTerm.toLowerCase());

      const balance = Math.round(Number(b.balance) * 100) / 100;

      const statut =
        balance === 0
          ? 'equilibre'
          : balance > 0
            ? 'credit'
            : 'dette';

      const matchStatus =
        this.statusFilter === '' || this.statusFilter === statut;

      return matchName && matchStatus;
    });
  }

  downloadReport(): void {

  this.balanceService.downloadMouvementReport(
    this.startDate,
    this.endDate
  ).subscribe({
    next: (res: Blob) => {

      const blob = new Blob([res], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });

      const url = window.URL.createObjectURL(blob);

      const link = document.createElement('a');
      link.href = url;
      link.download = 'RAPPORT_MOUVEMENTS.xlsx';
      link.click();

      window.URL.revokeObjectURL(url);
    },

    error: (err) => {
      console.error('Erreur téléchargement rapport', err);
    }
  });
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