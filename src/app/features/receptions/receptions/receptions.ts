import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ReceptionUv } from '../../../core/models/reception';
import { CommandeUV } from '../../../core/models/commande';
import { ReceptionUvService } from '../../../core/services/reception';
import { CommandeUVService } from '../../../core/services/commande';
import { PermissionService } from '../../../core/services/permission';

@Component({
  selector: 'app-reception-uv',
  templateUrl: './receptions.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class ReceptionComponent implements OnInit {

  permissions: any;

  currentPage = 1;
  lastPage = 1;

  receptions: ReceptionUv[] = [];
  commandes: CommandeUV[] = [];
  loading = false;
  error = '';

  // Formulaire création
  showAddModal = false;
  formAdd = {
    commande_uv_id: '',
    uv_recue: 0
  };

  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'success';

  // Filtres
  searchPartenaire = '';
  filterCommande = '';
  filterDate = '';

    // Pour la modification
  showEditModal: boolean = false;

  selectedReception: any = {
    id: null,
    uv_recue: null,
    date_reception: ''
  };

  isUpdating: boolean = false;


  // Variables pour la suppression
  showDeleteModal = false;
  selectedReceptionToDelete: ReceptionUv | null = null;
  
 // Variables pour le modal Voir
 showVoirModal = false;
 selectedCommande: any = null;

  constructor(
    private service: ReceptionUvService,
    private commandeService: CommandeUVService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data: any) => {
      this.permissionService.setPermissions(data); 
      this.permissions = data; 
    });
    
    this.loadReceptions();
    this.loadCommandes();
  }

    loadReceptions(page: number = 1): void {
    this.loading = true;

    this.service.getAll(page).subscribe({
      next: (res: any) => {
        this.receptions = res.data; 

        this.currentPage = res.current_page;
        this.lastPage = res.last_page;

        this.loading = false;
      },
        error: err => {
        console.error(err);
        this.error = 'Erreur lors du chargement des réceptions';
        this.loading = false;
      }
    });
  }


  loadCommandes(): void {
    this.commandeService.getAll().subscribe({
      next: data => {
      this.commandes = data.data.filter((c: CommandeUV) => c.statut !== 'recue_totalement');

      },
      error: err => console.error(err)
    });

  }

  // Modal création
  openAddModal() {
    this.formAdd = { commande_uv_id: '', uv_recue: 0 };
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  submitAdd() {
  if (!this.formAdd.commande_uv_id || this.formAdd.uv_recue <= 0) return;

  const payload = {
    commande_uv_id: Number(this.formAdd.commande_uv_id),
    uv_recue: Number(this.formAdd.uv_recue),
  };

  this.service.create(payload).subscribe({
    next: (res: any) => {
      // Affiche le toast
      this.showToastMessage(res.message, 'success');

      // Ajoute la réception directement au tableau
      this.receptions.unshift(res.data);

      // Ferme le modal et reset le formulaire
      this.closeAddModal();
      this.formAdd = { commande_uv_id: '', uv_recue: 0 };
    },
    error: (err) => {
      const msg = err.error?.message || 'Erreur lors de la création';
      this.showToastMessage(msg, 'error');
    }
  });
}



  showToastMessage(message: string, type: 'success' | 'error' | 'info') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 10000);
  }

  // Filtres appliqués
  get filteredReceptions(): ReceptionUv[] {
    return this.receptions.filter(r => {
      const matchesPartenaire = this.searchPartenaire
        ? r.commande?.partenaire?.nom?.toLowerCase().includes(this.searchPartenaire.toLowerCase())
        : true;

      const matchesCommande = this.filterCommande
        ? r.commande?.reference?.toLowerCase().includes(this.filterCommande.toLowerCase())
        : true;

      const matchesDate = this.filterDate
        ? r.date_reception?.startsWith(this.filterDate)
        : true;

      return matchesPartenaire && matchesCommande && matchesDate;
    });
  }


  //Pour la modification
  openEditModal(reception: any) {

    this.selectedReception = {
      id: reception.id,
      uv_recue: reception.uv_recue,
      date_reception: reception.date_reception
    };

    this.showEditModal = true;
  }
  closeEditModal() {
    this.showEditModal = false;
    this.selectedReception = {
      id: null,
      uv_recue: null,
      date_reception: ''
    };
  }

  updateReception() {

  if (!this.selectedReception.id) return;

  this.isUpdating = true;

  this.service
    .update(this.selectedReception.id, this.selectedReception)
    .subscribe({

      next: (res: any) => {

        // Toast maison
        this.showToastMessage(
          res.message || 'Réception modifiée avec succès',
          'success'
        );

        this.closeEditModal();

        // Recharge la liste
        this.loadReceptions();

        this.isUpdating = false;
      },

      error: (err) => {

        const msg = err.error?.message || 'Erreur lors de la modification';

        // Toast maison
        this.showToastMessage(msg, 'error');

        this.isUpdating = false;
      }
    });
}

// Ouvrir le modal de suppression
openDeleteModal(reception: ReceptionUv) {
  this.selectedReceptionToDelete = reception;
  this.showDeleteModal = true;
}

// Annuler la suppression
cancelDelete() {
  this.showDeleteModal = false;
  this.selectedReceptionToDelete = null;
}

// Confirmer la suppression
deleteReception() {
  if (!this.selectedReceptionToDelete) return;

  this.service.delete(this.selectedReceptionToDelete.id).subscribe({
    next: (res: any) => {
      // Retirer du tableau local
      this.receptions = this.receptions.filter(r => r.id !== this.selectedReceptionToDelete!.id);

      this.showToastMessage(res.message || 'Réception supprimée avec succès', 'success');

      // Fermer le modal
      this.cancelDelete();
    },
    error: (err) => {
      const msg = err.error?.message || 'Erreur lors de la suppression';
      this.showToastMessage(msg, 'error');
      this.cancelDelete();
    }
  });
}
// Ouvrir le modal Voir
openVoirModal(reception: ReceptionUv) {
  
  this.selectedCommande = reception.commande;
  if(this.selectedCommande){
    this.selectedCommande.receptions = [reception]; 
  }

  this.showVoirModal = true;
}
closeVoir() {
  this.showVoirModal = false;
  this.selectedCommande = null;
}
statutColor(statut: string | undefined) {
  switch(statut) {
    case 'En cours': return 'bg-yellow-500/20 text-yellow-400';
    case 'Terminé': return 'bg-green-500/20 text-green-400';
    case 'Annulé': return 'bg-red-500/20 text-red-400';
    default: return 'bg-gray-500/20 text-gray-400';
  }
}


}
