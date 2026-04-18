import { Component, OnInit } from '@angular/core';
import { BanqueService } from '../../core/services/banque';
import { Banque, BanqueCreate } from '../../core/models/banque';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PermissionService} from '../../core/services/permission';

@Component({
  selector: 'app-banque',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './banque.html',
})
export class BanqueComponent implements OnInit {

  permissions: any;
  currentPage = 1;
  lastPage = 1;


  banques: Banque[] = [];
  filteredBanques: Banque[] = [];
  search = '';
  showAddModal = false;
  showModifierModal = false;
  showConfirmModal = false;
  loading = false;
  formAdd: BanqueCreate = { libelle: '' };
  editData: BanqueCreate = { libelle: '' };
  selectedBanque: Banque | null = null;

  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  constructor(
    private service: BanqueService,
    private permissionService: PermissionService
  ) {}

  ngOnInit() {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data: any) =>{
      this.permissionService.setPermissions(data);
      this.permissions= data;
    })

    this.loadBanques();
  
  }

    loadBanques(page: number = 1) {
    this.loading = true;
    this.service.getAll(page).subscribe({
      next: (res: any) => {
        this.banques = res.data;
        this.currentPage = res.current_page;
        this.lastPage = res.last_page;
        this.filteredBanques = this.banques;
        this.loading = false;
      },
      error: (err) => { 
        this.showToastMessage(err.error.message || err.message, 'error'); 
        this.loading = false;
      }
    });
  }

  // Filtres
  filterList() {
    this.filteredBanques = this.banques.filter(b =>
      b.libelle.toLowerCase().includes(this.search.toLowerCase())
    );
  }

  // Toast
  showToastMessage(msg: string, type: 'success' | 'error' | 'info') {
    this.toastMessage = msg;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }

  // MODAL AJOUT
  openAddModal() { this.showAddModal = true; }
  closeAddModal() { this.showAddModal = false; this.formAdd = { libelle: '' }; }

  submitAdd() {
    this.loading = true;
    this.service.create(this.formAdd).subscribe({
      next: (res) => {
        this.showToastMessage('Banque ajoutée !', 'success');
        this.loadBanques();
        this.closeAddModal();
        this.loading = false;
      },
      error: (err) => { this.showToastMessage(err.error.message || err.message, 'error'); this.loading = false; }
    });
  }

  // MODAL MODIFIER
  openModifier(b: Banque) { this.editData = { libelle: b.libelle }; this.selectedBanque = b; this.showModifierModal = true; }
  closeModifier() { this.showModifierModal = false; this.editData = { libelle: '' }; this.selectedBanque = null; }

  saveModification() {
    if (!this.selectedBanque) return;
    this.loading = true;
    this.service.update(this.selectedBanque.id, this.editData).subscribe({
      next: (res) => {
        this.showToastMessage('Banque modifiée !', 'success');
        this.loadBanques();
        this.closeModifier();
        this.loading = false;
      },
      error: (err) => { this.showToastMessage(err.error.message || err.message, 'error'); this.loading = false; }
    });
  }

  // MODAL SUPPRIMER
  openConfirmModal(b: Banque) { this.selectedBanque = b; this.showConfirmModal = true; }
  closeConfirmModal() { this.showConfirmModal = false; this.selectedBanque = null; }

  confirmDelete() {
    if (!this.selectedBanque) return;
    this.service.delete(this.selectedBanque.id).subscribe({
      next: (res) => {
        this.showToastMessage('Banque supprimée !', 'success');
        this.loadBanques();
        this.closeConfirmModal();
      },
      error: (err) => this.showToastMessage(err.error.message || err.message, 'error')
    });
  }
}
