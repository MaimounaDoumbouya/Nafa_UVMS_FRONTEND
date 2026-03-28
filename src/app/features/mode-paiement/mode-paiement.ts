import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { ModePaiementService } from '../../core/services/mode-paiement';
import { ModePaiement,ModePaiementCreate } from '../../core/models/mode-paiement';
import { PermissionService } from '../../core/services/permission';

@Component({
  selector: 'app-mode-paiement',
  standalone: true,
  templateUrl: './mode-paiement.html',
  imports: [CommonModule, FormsModule]
})
export class ModePaiementComponent implements OnInit {

  permissions: any

  currentPage = 1;
  lastPage = 1;

  modes: ModePaiement[] = [];

  search = '';
  typeFilter = '';

  showAddModal = false;
  showModifierModal = false;
  showConfirmModal = false;

  selectedMode: ModePaiement | null = null;

  loading = false;

  formAdd: ModePaiementCreate = {
    libelle: '',
    type: 'espece'
  };

  editData: ModePaiementCreate = {
    libelle: '',
    type: 'espece'
  };

  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';
  showToast = false;

  constructor(
    private modeService: ModePaiementService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data:any) =>{
      this.permissionService.setPermissions(data);
      this.permissions=data;
    })

    this.loadModes();
  }

  // =====================
  // LOAD
  // =====================
  loadModes(page: number = 1) {
  this.currentPage = page;
  this.modeService.getAll(this.currentPage).subscribe({
    next: (res: any) => {
      this.modes = res.data;
      this.lastPage = res.last_page;
    },
    error: () => this.showNotification('Erreur chargement', 'error')
  });
}
  // =====================
  // FILTRE
  // =====================
  get filteredModes(): ModePaiement[] {
    return this.modes.filter(m => {

      const matchLibelle =
        m.libelle.toLowerCase().includes(this.search.toLowerCase());

      const matchType =
        this.typeFilter === ''
          ? true
          : m.type === this.typeFilter;

      return matchLibelle && matchType;

    });
  }

  // =====================
  // AJOUT
  // =====================
  openAddModal() {
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
    this.formAdd = {
      libelle: '',
      type: 'espece'
    };
  }

  submitAdd() {

    if (!this.formAdd.libelle) {
      this.showNotification('Libellé obligatoire', 'error');
      return;
    }

    this.loading = true;

    this.modeService.create(this.formAdd).subscribe({

      next: (res: any) => {

        this.loading = false;

        this.showNotification(
          res.message || 'Mode créé avec succès',
          'success'
        );

        this.closeAddModal();
        this.loadModes();
      },

      error: (err) => {

        this.loading = false;

        const msg =
          err.error?.message ||
          'Erreur ajout';

        this.showNotification(msg, 'error');
      }
    });
  }

  // =====================
  // MODIFIER
  // =====================
  openModifier(m: ModePaiement) {

    this.selectedMode = m;

    this.editData = {
      libelle: m.libelle,
      type: m.type
    };

    this.showModifierModal = true;
  }

  closeModifier() {
    this.showModifierModal = false;
    this.selectedMode = null;
  }

  saveModification() {

    if (!this.selectedMode) return;

    this.modeService
      .update(this.selectedMode.id, this.editData)
      .subscribe({

        next: (res: any) => {

          this.showNotification(
            res.message || 'Modification réussie',
            'success'
          );

          this.closeModifier();
          this.loadModes();
        },

        error: (err) => {

          const msg =
            err.error?.message ||
            'Erreur modification';

          this.showNotification(msg, 'error');
        }
      });
  }

  // =====================
  // SUPPRESSION
  // =====================
  openConfirmModal(m: ModePaiement) {
    this.selectedMode = m;
    this.showConfirmModal = true;
  }

  closeConfirmModal() {
    this.showConfirmModal = false;
    this.selectedMode = null;
  }

  confirmDelete() {

    if (!this.selectedMode) return;

    this.modeService.delete(this.selectedMode.id)
      .subscribe({

        next: (res: any) => {

          this.showNotification(
            res.message || 'Supprimé avec succès',
            'success'
          );

          this.closeConfirmModal();
          this.loadModes();
        },

        error: (err) => {

          const msg =
            err.error?.message ||
            'Erreur suppression';

          this.showNotification(msg, 'error');
        }
      });
  }

  // =====================
  // TOAST
  // =====================
  showNotification(
    message: string,
    type: 'success' | 'error' | 'info' = 'info'
  ) {

    this.toastMessage = message;
    this.toastType = type;

    this.showToast = true;

    setTimeout(() => {
      this.showToast = false;
    }, 3000);
  }

}
