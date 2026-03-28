import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DeblocageDetail } from '../../../core/models/deblocage-detail';
import { DeblocageDetailService } from '../../../core/services/deblocage-detail';
import { Deblocage } from '../../../core/models/deblocage';
import { DeblocageService } from '../../../core/services/deblocage';
import { PermissionService } from '../../../core/services/permission';

@Component({
  selector: 'app-deblocage-detail',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    DecimalPipe
  ],
  templateUrl: './unlock-detail.html',
  styleUrls: ['./unlock-detail.css']
})
export class UnlockDetailComponent implements OnInit {

  currentPage = 1;
  lastPage = 1;


  permissions: any;

  // ====================
  // LISTES
  // ====================
  details: DeblocageDetail[] = [];
  filteredDetails: DeblocageDetail[] = [];
  deblocagesGlobaux: Deblocage[] = [];

  // ====================
  // FILTRES
  // ====================
  searchText = '';
  filterDate = '';
  selectedGlobalId: number | null = null;

  // ====================
  // MODALES
  // ====================
  showAddModal = false;
  showVoirModal = false;
  showToast = false;

  selectedDetail: DeblocageDetail | null = null;

  // ====================
  // FORM AJOUT
  // ====================
  formAdd = {
    deblocage_id: 0,
    montant: 0,
    commentaire: ''
  };

  loading = false;

  // TOAST
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  constructor(
    private detailService: DeblocageDetailService,
    private deblocageService: DeblocageService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {


      // Charger les permissions depuis le backend
    this.permissionService.loadPermissions().subscribe((data: any) => {
      this.permissionService.setPermissions(data); // stocke dans le service
      this.permissions = data; // stocke localement pour ton composant
    });

    this.loadDetails();
    this.loadDeblocages();
  }

  // ====================
  // CHARGEMENT
  // ====================
    loadDetails(page: number = 1): void {
    this.loading = true;

    this.detailService.getAll(page).subscribe({
      next: (res: any) => {
        this.details = res.data;
        this.filteredDetails = this.details;

        this.currentPage = res.current_page;
        this.lastPage = res.last_page;

        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.showNotification('Erreur chargement', 'error');
      }
    });
  }

  loadDeblocages(): void {  
  this.deblocageService.getAll().subscribe({
    next: (res: any) => {
      this.deblocagesGlobaux = Array.isArray(res) ? res : (res.data ? res.data : []);
    },
    error: () => {
      this.showNotification('Erreur chargement déblocages', 'error');
    }
  });
}


  // ====================
  // FILTRES
  // ====================
  applyFilters(): void {
  const search = this.searchText.trim().toLowerCase();

  this.filteredDetails = this.details.filter(d => {

    const matchSearch =
      !search ||
      d.reference?.toLowerCase().includes(search) ||
      d.montant.toString().includes(search);

    const matchDate =
      !this.filterDate ||
      new Date(d.created_at).toISOString().slice(0, 10) === this.filterDate;

    const matchGlobal =
      !this.selectedGlobalId ||
      d.deblocage_id === +this.selectedGlobalId;

    return matchSearch && matchDate && matchGlobal;
  });
}


  // ====================
  // MODAL AJOUT
  // ====================
  openAddModal(): void {
    this.showAddModal = true;
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.formAdd = { deblocage_id: 0, montant: 0, commentaire: '' };
  }

  submitAdd(): void {
    if (!this.formAdd.deblocage_id || !this.formAdd.montant) return;

    this.detailService.create(this.formAdd).subscribe({
      next: () => {
        this.loadDetails();
        this.closeAddModal();
        this.showNotification('Détail ajouté', 'success');
      },
      error: (err) => {
        this.showNotification(err.error?.message || 'Erreur ajout', 'error');
      }
    });
  }

  // ====================
  // MODAL VOIR
  // ====================
  openVoir(detail: DeblocageDetail): void {
    this.selectedDetail = detail;
    this.showVoirModal = true;
  }

  closeVoir(): void {
    this.showVoirModal = false;
    this.selectedDetail = null;
  }

  // ====================
  // SUPPRESSION
  // ====================
  openDelete(detail: DeblocageDetail): void {
    if (!confirm('Confirmer la suppression ?')) return;

    this.detailService.delete(detail.id).subscribe({
      next: () => {
        this.loadDetails();
        this.showNotification('Supprimé', 'success');
      },
      error: () => {
        this.showNotification('Erreur suppression', 'error');
      }
    });
  }

  // ====================
  // TOAST
  // ====================
  showNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
}
