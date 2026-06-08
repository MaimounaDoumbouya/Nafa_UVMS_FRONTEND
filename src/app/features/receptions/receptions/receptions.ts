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
  partenaires: any[] = [];

  loading = false;
  error = '';

  // Formulaire création
  showAddModal = false;
  formAdd = {
    commande_uv_id: null,
    partenaire_id: null,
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

  /*selectedReception: any = {
    id: null,
    uv_recue: null,
    date_reception: ''
  };*/

  isUpdating: boolean = false;


  // Variables pour la suppression
  showAnnulerModal = false;
  selectedReceptionToCancel: ReceptionUv | null = null;
  
 // Variables pour le modal Voir
 showVoirModal = false;
 selectedReception: any = null;

 

  constructor(
    private service: ReceptionUvService,  
    private commandeService: CommandeUVService,
    private permissionService: PermissionService,
  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data: any) => {
      this.permissionService.setPermissions(data); 
      this.permissions = data; 
    });
    
    this.loadReceptions();
    this.loadCommandes();
    this.loadPartenaires();
  }

  loadReceptions(page: number = 1): void {
    this.loading = true;

    this.service.getAll(page).subscribe({
      next: (res: any) => {

        this.receptions = res.data ?? [];   

        this.currentPage = res.current_page;
        this.lastPage = res.last_page;

        this.loading = false;
      },
        error: err => {
        console.error(err);
        console.log(this.receptions)
        this.error = 'Erreur lors du chargement des réceptions';
        this.loading = false;
      }
    });
  }

   loadPartenaires(): void {
    this.service.getAllPartenaireWithoutPagination().subscribe({
      next: (res: any) => {
        this.partenaires = res;
        //console.log(this.partenaires)
      },    
      error: err => console.error(err)
    });
  }

  loadCommandes(): void {
    this.commandeService.getAll().subscribe({
      next: data => {
      this.commandes = data.data;

      },
      error: err => console.error(err)
    });

  }

  // Modal création
  openAddModal() {
    this.formAdd = { commande_uv_id: null,partenaire_id: null, uv_recue: 0 };
    this.showAddModal = true;
  }

  closeAddModal() {
    this.showAddModal = false;
  }

  submitAdd() {

      if (this.formAdd.uv_recue <= 0) return;
      const payload: any = {
        uv_recue: Number(this.formAdd.uv_recue),
      };

      if (this.formAdd.commande_uv_id) {
        payload.commande_uv_id = Number(this.formAdd.commande_uv_id);
      }

      if (this.formAdd.partenaire_id) {
        payload.partenaire_id = Number(this.formAdd.partenaire_id);
      }

      if (!payload.commande_uv_id && !payload.partenaire_id) {
        this.showToastMessage('Commande ou partenaire obligatoire', 'error');
        return;
      }


      this.service.create(payload).subscribe({
        next: (res: any) => {
          this.showToastMessage(res.message, 'success');
          if (!Array.isArray(this.receptions)) {
              this.receptions = [];
            }
          this.receptions.unshift(res.data);
          this.closeAddModal(); 

          this.formAdd = {
            commande_uv_id: null,
            partenaire_id: null,
            uv_recue: 0
          };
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
    return (this.receptions ?? []).filter(r => {
      const matchesPartenaire = this.searchPartenaire
        ? r.partenaire?.nom.toLowerCase().includes(this.searchPartenaire.toLowerCase())
        : true;

    
      const matchesDate = this.filterDate
        ? r.date_reception?.startsWith(this.filterDate)
        : true;

      return matchesPartenaire && matchesDate;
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

// Ouvrir le modal de l'anulation
openAnnulerModal(reception: ReceptionUv) {
  this.selectedReceptionToCancel = reception;
  this.showAnnulerModal = true;
}

// Annuler la suppression
cancelAnnuler() {
  this.showAnnulerModal = false;
  this.selectedReceptionToCancel = null;
}

annulerReception() {
  if (!this.selectedReceptionToCancel) return;

  this.service.annuler(this.selectedReceptionToCancel.id).subscribe({
    next: (res: any) => {

      this.receptions = this.receptions.map(r =>
        r.id === this.selectedReceptionToCancel!.id
          ? { ...r, statut: 'annule' }
          : r
      );

      this.showToastMessage(res.message || 'Réception annulée', 'success');
      this.cancelAnnuler();
    },
    error: (err) => {
      this.showToastMessage(err.error?.message || 'Erreur annulation', 'error');
    }
  });
}
// Ouvrir le modal Voir
openVoirModal(reception: ReceptionUv) {
  
  this.selectedReception = reception;
    if (this.selectedReception) {
     this.selectedReception = reception;
  }

  this.showVoirModal = true;
}
closeVoir() {
  this.showVoirModal = false;
  this.selectedReception = null;
}

statutColor(statut: string | undefined) {
    switch(statut) {
      case 'commandee': return 'bg-yellow-500/20 text-yellow-700';
      case 'recue_partiellement': return 'bg-blue-500/20 text-blue-700';
      case 'recue_totalement': return 'bg-green-500/20 text-green-700';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  }



}
