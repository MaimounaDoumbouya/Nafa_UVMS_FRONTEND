import { Component, OnInit } from '@angular/core';
import { CommonModule, DatePipe, DecimalPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { DeblocageService } from '../../../core/services/deblocage';
import { Deblocage, DeblocageCreate } from '../../../core/models/deblocage';
import { DeblocageDetail } from '../../../core/models/deblocage-detail';
import { DeblocageDetailService } from '../../../core/services/deblocage-detail';
import { PermissionService } from '../../../core/services/permission';

@Component({
  selector: 'app-deblocage',
  standalone: true,
  templateUrl: './unlocks.html',
  imports: [
    CommonModule,
    FormsModule,
    DatePipe,
    DecimalPipe
  ]
})
export class DeblocageGlobalComponent implements OnInit {


  permissions: any;

  currentPage = 1;
  lastPage = 1;


  // ====================
  // LISTES
  // ====================
  deblocages: Deblocage[] = [];
  detail: DeblocageDetail[] = [];

  // reste d’hier
  restDernier: number = 0;

  // ====================
  // FILTRES
  // ====================
  searchText = '';
  filterDate = '';
  filterStatut = '';

  // ====================
  // MODALES
  // ====================
  showAddModal = false;
  showVoirModal = false;
  showModifierModal = false;
  showValiderModal = false;
  showToast = false;

  selectedDeblocage: Deblocage | null = null;

  // ====================
  // FORM AJOUT
  // ====================
  formAdd: DeblocageCreate = {
    date_deblocage: '',
    montant_total: 0,
    commentaire: ''
  };

  // FORM MODIF
  editData = {
    montant_total: 0,
    commentaire: ''
  };

  loading = false;

  // TOAST
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  constructor(
    private deblocageService: DeblocageService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {
    
    
    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data: any) => {
      this.permissionService.setPermissions(data); 
      this.permissions = data; 
    });
    
    this.loadDeblocages();
  }

  // ======================
  // CHARGEMENT
  // ======================
  loadDeblocages(page: number = 1) {
    this.currentPage = page;
    this.deblocageService.getAll(page).subscribe({
      next: (res) => {
        this.deblocages = res.data;      // data = liste des déblocages
        this.currentPage = res.current_page;
        this.lastPage = res.last_page;
      },
      error: (err) => this.handleError(err, 'Erreur chargement')
    });
  }

  // ======================
  // FILTRE
  // ======================
  get filteredDeblocages(): Deblocage[] {
    return this.deblocages.filter(d => {

      const search = this.searchText.toLowerCase();

      const matchSearch =
        d.reference.toLowerCase().includes(search) ||
        d.montant_total.toString().includes(search);

      const matchDate = this.filterDate
        ? d.date_deblocage === this.filterDate
        : true;

      const matchStatut = this.filterStatut
        ? (this.filterStatut === 'valide' ? d.valide : !d.valide)
        : true;

      return matchSearch && matchDate && matchStatut;
    });
  }

  // ======================
  // AJOUT
  // ======================
  openAddModal() {
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
    this.formAdd = { date_deblocage: '', montant_total: 0, commentaire: '' };
  }

  submitAdd() {
    this.loading = true;

    this.deblocageService.create(this.formAdd).subscribe({

      next: () => {
        this.loading = false;
        this.showNotification('Déblocage ajouté', 'success');
        this.closeAddModal();
        this.loadDeblocages();
      },

      error: (err) => {
        this.loading = false;
        this.handleError(err, 'Erreur ajout');
      }

    });
  }

  // ======================
  // VOIR (AVEC DETAILS)
  // ======================
  openVoir(d: Deblocage) {

    this.deblocageService.getById(d.id).subscribe({

      next: (res: any) => {

        this.selectedDeblocage = res.deblocage;
        this.detail = res.deblocage.details || [];
        this.restDernier = res.reste_hier || 0;

        this.showVoirModal = true;
      },

      error: (err) => {
        this.handleError(err, 'Erreur chargement détails');
      }

    });
  }

  closeVoir() {
    this.showVoirModal = false;
    this.selectedDeblocage = null;
    this.detail = [];
  }

  // ======================
  // MODIFIER
  // ======================
  openModifier(d: Deblocage) {
    this.selectedDeblocage = d;

    this.editData = {
      montant_total: d.montant_total,
      commentaire: d.commentaire || ''
    };

    this.showModifierModal = true;
  }

  closeModifier() {
    this.showModifierModal = false;
    this.selectedDeblocage = null;
  }

  saveModification() {
    if (!this.selectedDeblocage) return;

    this.deblocageService.update(this.selectedDeblocage.id, this.editData)
      .subscribe({

        next: () => {
          this.showNotification('Modification réussie', 'success');
          this.closeModifier();
          this.loadDeblocages();
        },

        error: (err) => {
          this.handleError(err, 'Erreur modification');
        }

      });
  }

  // ======================
  // VALIDER
  // ======================
  openValider(d: Deblocage) {
    this.selectedDeblocage = d;
    this.showValiderModal = true;
  }

  closeValider() {
    this.showValiderModal = false;
    this.selectedDeblocage = null;
  }

  confirmValider() {
    if (!this.selectedDeblocage) return;

    this.deblocageService.valider(this.selectedDeblocage.id)
      .subscribe({

        next: () => {
          this.showNotification('Déblocage validé', 'success');
          this.closeValider();
          this.loadDeblocages();
        },

        error: (err) => {
          this.handleError(err, 'Erreur validation');
        }

      });
  }

  // ======================
  // ERREURS
  // ======================
  handleError(err: any, defaultMsg: string) {

    if (err.error?.errors) {
      const first = Object.values(err.error.errors)[0] as string[];
      this.showNotification(first[0], 'error');
    }

    else if (err.error?.message) {
      this.showNotification(err.error.message, 'error');
    }

    else {
      this.showNotification(defaultMsg, 'error');
    }
  }

  // ======================
  // TOAST
  // ======================
  showNotification(message: string, type: 'success' | 'error' | 'info' = 'info') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }
} 