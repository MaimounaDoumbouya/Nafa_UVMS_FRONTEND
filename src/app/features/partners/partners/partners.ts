import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { PartenaireService } from '../../../core/services/partenaire';
import { Partenaire, PartenaireCreate } from '../../../core/models/partenaire';
import { PermissionService } from '../../../core/services/permission';

@Component({
  selector: 'app-partenaire',
  standalone: true,
  templateUrl: './partners.html',
  imports: [CommonModule, FormsModule]
})
export class PartenaireComponent implements OnInit {

  permissions: any;

  currentPage = 1;
  lastPage = 1;
  resume: any = null;
  // =====================
  // DONNEES
  // =====================
  partenaires: Partenaire[] = [];

  search = '';
  statut = '';
  minPlafond: number | null = null;
  maxPlafond: number | null = null;

  // =====================
  // MODALS
  // =====================
  showAddModal = false;
  showVoirModal = false;
  showModifierModal = false;
  showConfirmModal = false;

  selectedPartenaire: Partenaire | null = null;

  loading = false;

  // =====================
  // FORM AJOUT
  // =====================
  formAdd: PartenaireCreate = {
    nom: '',
    plafond_journalier: 0,
    delai_livraison_jours: 0,
    actif: true
  };

  // =====================
  // FORM MODIF
  // =====================
  editData = {
    nom: '',
    plafond_journalier: 0,
    delai_livraison_jours: 0
  };

  // =====================
  // TOAST
  // =====================
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';
  showToast = false;


  constructor(

    private partenaireService: PartenaireService,
    private permissionService: PermissionService

  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data:any) => {
      this.permissionService.setPermissions(data);
      this.permissions = data;
    })

    this.loadPartenaires();
  }

  // =====================
  // CHARGEMENT
  // =====================
  loadPartenaires(page: number = 1) {
  this.currentPage = page;
  this.partenaireService.getAll(this.currentPage).subscribe({
    next: (res: any) => {
      this.partenaires = res.data;
      this.currentPage = res.current_page;
      this.lastPage = res.last_page;
    },
    error: () => this.showNotification('Erreur lors du chargement', 'error')
  });
}

  // =====================
  // FILTRAGE
  // =====================
  get filteredPartenaires(): Partenaire[] {

    return this.partenaires.filter(p => {

      const matchNom =
        p.nom.toLowerCase().includes(this.search.toLowerCase());

      const matchStatut =
        this.statut === ''
          ? true
          : this.statut === 'actif'
          ? p.actif
          : !p.actif;

      const matchMin =
        this.minPlafond !== null
          ? p.plafond_journalier >= this.minPlafond
          : true;

      const matchMax =
        this.maxPlafond !== null
          ? p.plafond_journalier <= this.maxPlafond
          : true;

      return matchNom && matchStatut && matchMin && matchMax;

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
      nom: '',
      plafond_journalier: 0,
      delai_livraison_jours: 0,
      actif: true
    };

  }

  submitAdd() {

    if (!this.formAdd.nom) {
      this.showNotification('Nom obligatoire', 'error');
      return;
    }

    this.loading = true;

    this.partenaireService.create(this.formAdd).subscribe({

      next: () => {

        this.loading = false;

        this.showNotification(
          'Partenaire ajouté avec succès',
          'success'
        );

        this.closeAddModal();
        this.loadPartenaires();

      },

      error: err => {

        this.loading = false;

        const msg =
          err?.error?.message ||
          'Erreur lors de l’ajout';

        this.showNotification(msg, 'error');

      }

    });

  }


  // =====================
  // VOIR
  openVoir(p: Partenaire) {

    this.partenaireService.get(p.id).subscribe({
      next: (data) => {

        this.selectedPartenaire = data;
        this.showVoirModal = true;

      },
      error: () => {
        this.showNotification('Erreur chargement détails', 'error');
      }
    });

  }


  closeVoir() {

    this.showVoirModal = false;
    this.selectedPartenaire = null;

  }


  // =====================
  // MODIFIER
  // =====================
  openModifier(p: Partenaire) {

    this.selectedPartenaire = p;

    this.editData = {
      nom: p.nom,
      plafond_journalier: p.plafond_journalier,
      delai_livraison_jours: p.delai_livraison_jours
    };

    this.showModifierModal = true;

  }

  closeModifier() {

    this.showModifierModal = false;
    this.selectedPartenaire = null;

  }


  saveModification() {
  if (!this.selectedPartenaire) return;

  this.partenaireService
    .update(this.selectedPartenaire.id, this.editData)
    .subscribe({

      next: (res: any) => {

        this.showNotification(
          res.message || 'Modification réussie',
          'success'
        );

        this.closeModifier();
        this.loadPartenaires();
      },

      error: (err) => {

        const msg = err.error?.message || 'Erreur modification';

        this.showNotification(msg, 'error'); 
      }
    });
}



  // =====================
  // ACTIVER / DESACTIVER
  // =====================
  openConfirmModal(p: Partenaire) {

    this.selectedPartenaire = p;
    this.showConfirmModal = true;

  }

  closeConfirmModal() {

    this.showConfirmModal = false;
    this.selectedPartenaire = null;

  }


  confirmToggle() {
  if (!this.selectedPartenaire) return;

  const obs = this.selectedPartenaire.actif
    ? this.partenaireService.desactiver(this.selectedPartenaire.id)
    : this.partenaireService.activer(this.selectedPartenaire.id);

  obs.subscribe({

    next: (res: any) => {

      this.showNotification(
        res.message || 'Action effectuée',
        'success'
      );

      this.closeConfirmModal();
      this.loadPartenaires();
    },

    error: (err) => {

      const msg = err.error?.message || 'Erreur action';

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

  };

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

