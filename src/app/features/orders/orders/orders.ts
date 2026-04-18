import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CommandeUV } from '../../../core/models/commande';
import { CommandeUVService } from '../../../core/services/commande';
import { PermissionService } from '../../../core/services/permission';
import { Banque } from '../../../core/models/banque';
import { Partenaire } from '../../../core/models/dashboard';
import { ModePaiement } from '../../../core/models/mode-paiement';

@Component({
  selector: 'app-commande-uv',
  templateUrl: './orders.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class CommandeUvComponent implements OnInit {

  today = new Date().toISOString().split('T')[0];

  permissions: any ;

  currentPage = 1;
  lastPage = 1; AllBanques: any[] = [];


  commandes: CommandeUV[] = [];
  loading: boolean = false;
  error: string = '';

  // Filtres
  search: string = '';
  dateFilter: string = '';
  statutFilter: string = '';

  // Modals
  showAddModal = false;
  showEditModal = false;
  showDeleteModal = false;
  showVoirModal = false;

  formAdd: any = {
    partenaire_id: null,
    mode_paiement_id: null,
    banque_id: null,
    montant_commande: null,
    uv_commandee: null,
    date_commande: null
  };


  editData: any = {};
  deleteTarget: CommandeUV | null = null;
  selectedCommande: any = null;

  // Données externes
  allPartenaires: Partenaire[] = [];
  allModesPaiement: ModePaiement[] = [];
  allBanques: Banque[] = [];


  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  

  constructor(
    private service: CommandeUVService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data: any) => {
      this.permissionService.setPermissions(data); 
      this.permissions = data; 
    });

    this.loadCommandes();
    this.loadAllPartenaires();
    this.loadAllModesPaiement();
    this.loadAllBanques();
  }

  // =================== CHARGEMENT ===================
    loadCommandes(page: number = 1): void {
      this.loading = true;

      this.service.getAll(page).subscribe({
        next: (res) => {
         

          // Assurer que commandes est TOUJOURS un tableau
          this.commandes = Array.isArray(res?.data) ? res.data : [];

          // Pagination
          this.currentPage = res?.current_page ?? 1;
          this.lastPage = res?.last_page ?? 1;

          this.loading = false;
        },
        error: () => {
          this.showToastMessage('Erreur lors du chargement des commandes', 'error');
          this.loading = false;
        }
    });
  }


 loadAllPartenaires() {
    this.service.getAllPartenaireWithoutPagination().subscribe({
      next: (res: any) => {
        this.allPartenaires = res;
      },
      error: (err) => {
        this.showToastMessage('Erreur chargement partenaire (select)', 'error');
      }
    });
  }

loadAllModesPaiement() {
    this.service.getAllModesPaiementWithoutPagination().subscribe({
      next: (res: any) => {
        this.allModesPaiement = res;
      },
      error: (err) => {
        this.showToastMessage('Erreur chargement mode de paiement (select)', 'error');
      }
    });
  }


    loadAllBanques() {
    this.service.getAllWithoutPagination().subscribe({
      next: (res: any) => {
        this.allBanques = res;
      },
      error: (err) => {
        this.showToastMessage('Erreur chargement banques (select)', 'error');
      }
    });
  }



  // =================== FILTRAGE ===================
    get filteredCommandes(): CommandeUV[] {

    if (!Array.isArray(this.commandes)) return [];

    return this.commandes.filter(c => {
      const matchesSearch = this.search
        ? c?.partenaire?.nom?.toLowerCase().includes(this.search.toLowerCase())
        : true;

      const matchesDate = this.dateFilter
        ? c?.created_at?.startsWith(this.dateFilter)
        : true;

      const matchesStatut = this.statutFilter
        ? c?.statut === this.statutFilter
        : true;

      return matchesSearch && matchesDate && matchesStatut;
    });
  }


  statutColor(statut: string) {
    switch (statut) {
      case 'commandee': return 'bg-yellow-500/20 text-yellow-700';
      case 'recue_partiellement': return 'bg-blue-500/20 text-blue-700';
      case 'recue_totalement': return 'bg-green-500/20 text-green-700';
      case 'en_retard': return 'bg-red-500/20 text-red-700';
      default: return 'bg-gray-500/20 text-gray-400';
    }
  }

  // =================== CREATION ===================
  openAddModal() {
    this.formAdd = {
      partenaire_id: null,
      mode_paiement_id: null,
      banque_id: null,
      montant_commande: null,
      uv_commandee: null,
      date_commande: null
    };

    this.formAdd.date_commande = new Date().toISOString().split('T')[0];
    this.showAddModal = true;
  }



  closeAddModal() { this.showAddModal = false; }

  submitAdd() {
    this.service.create(this.formAdd).subscribe({
      next: () => {
        this.showToastMessage('Commande créée avec succès', 'success');
        this.closeAddModal();
        this.loadCommandes();
      },
      error: (err) => this.showToastMessage(err.error.message || 'Erreur lors de la création', 'error')
    });
  }

  // =================== MODIFICATION ===================
  openEdit(cmd: CommandeUV) {
    if (cmd.uv_recue > 0) {
      this.showToastMessage('Impossible de modifier une commande déjà reçue', 'error');
      return;
    }
    this.editData = { ...cmd };
    this.showEditModal = true;
  }

  closeEdit() {
    this.showEditModal = false;
    this.editData = {};
  }

  submitEdit() {
    this.service.update(this.editData.id, this.editData).subscribe({
      next: () => {
        this.showToastMessage('Commande modifiée avec succès', 'success');
        this.closeEdit();
        this.loadCommandes();
      },
      error: (err) => this.showToastMessage(err.error.message || 'Erreur lors de la modification', 'error')
    });
  }

  // =================== SUPPRESSION ===================
  confirmDelete(cmd: CommandeUV) {
    if (cmd.uv_recue > 0) {
      this.showToastMessage('Impossible de supprimer une commande déjà reçue', 'error');
      return;
    }
    this.deleteTarget = cmd;
    this.showDeleteModal = true;
  }

  cancelDelete() {
    this.showDeleteModal = false;
    this.deleteTarget = null;
  }

  deleteCommande() {
    if (!this.deleteTarget) return;
    this.service.delete(this.deleteTarget.id).subscribe({
      next: () => {
        this.showToastMessage('Commande supprimée avec succès', 'success');
        this.showDeleteModal = false;
        this.deleteTarget = null;
        this.loadCommandes();
      },
      error: (err) => this.showToastMessage(err.error.message || 'Erreur lors de la suppression', 'error')
    });
  }

  // =================== VOIR ===================
  openVoir(id: number) {
    this.service.getById(id).subscribe({
      next: (data) => {
        this.selectedCommande = data;
        this.showVoirModal = true;
      },
      error: () => this.showToastMessage('Erreur lors du chargement de la commande', 'error')
    });
  }

  closeVoir() {
    this.showVoirModal = false;
    this.selectedCommande = null;
  }

  // =================== TOAST ===================
  showToastMessage(message: string, type: 'success' | 'error' | 'info') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }
}
