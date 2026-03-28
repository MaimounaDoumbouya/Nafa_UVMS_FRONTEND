import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User, UserCreate, UserUpdate } from '../../../core/models/user';
import { UserService } from '../../../core/services/user';
import { PermissionService } from '../../../core/services/permission';

@Component({
  selector: 'app-user',
  templateUrl: './users.html',
  standalone: true,
  imports: [CommonModule, FormsModule]
})
export class UsersComponent implements OnInit {

  permissions:any;

  currentPage = 1;
  lastPage = 1;


  users: User[] = [];
  loading: boolean = false;
  error: string = '';

  // Filtres
  search: string = '';
  statutFilter: string = '';

  // Modals
  showAddModal = false;
  showEditModal = false;

  formAdd: UserCreate = {
    name: '',
    email: '',
    password: '',
    role: '',
    actif: true
  };

  editData: any = {};

  // Roles disponibles
  allRoles: { id: number; name: string }[] = [];


  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  //Reinitialisation
    showResetModal = false;
    resetTarget: User | null = null;
    showResetToast = false;
    resetToastUser: User | null = null;
    resetToastPassword: string = '';


  constructor(
    private userService: UserService,
    private permissionService: PermissionService
  ) {}

  ngOnInit(): void {

    //CHARGEMENT DES PERMISSIONS
    this.permissionService.loadPermissions().subscribe((data:any) =>{
      this.permissionService.setPermissions(data);
      this.permissions=data;
    })

    this.loadUsers();
    this.loadRoles();
  }

  // =================== CHARGEMENT ===================
    loadUsers(page: number = 1): void {
  this.loading = true;

  this.userService.getAll(page).subscribe({
    next: (data: any) => {

      this.users = data.data; // ✅ tableau
      this.currentPage = data.current_page;
      this.lastPage = data.last_page;

      this.loading = false;
    },
    error: () => {
      this.showToastMessage('Erreur lors du chargement des utilisateurs', 'error');
      this.loading = false;
    }
  });
}



  loadRoles(): void {
    this.userService.getRoles().subscribe({
      next: (data) => this.allRoles = data,
      error: () => this.showToastMessage('Erreur lors du chargement des rôles', 'error')
    });
  }

  // =================== FILTRAGE ===================
get filteredUsers(): User[] {
  return this.users.filter(u => {
    const matchesSearch = this.search
      ? u.name.toLowerCase().includes(this.search.toLowerCase()) ||
        u.email.toLowerCase().includes(this.search.toLowerCase())
      : true;

    const matchesStatut = this.statutFilter
      ? (!!u.actif) === (this.statutFilter === 'true')
      : true;

    //console.log(u.name, u.actif, this.statutFilter, matchesStatut);
    
    return matchesSearch && matchesStatut;
  });
}



  statutColor(actif: boolean) {
    return actif ? 'bg-green-500/20 text-green-400' : 'bg-red-500/20 text-red-400';
  }

  // =================== CREATION ===================
  openAddModal() { this.showAddModal = true; }
  closeAddModal() { this.showAddModal = false; }

  submitAdd() {
    this.userService.create(this.formAdd).subscribe({
      next: () => {
        this.showToastMessage('Utilisateur créé avec succès', 'success');
        this.closeAddModal();
        this.loadUsers();
      },
      error: (err) => this.showToastMessage(err.error.message || 'Erreur lors de la création', 'error')
    });
  }

  // =================== MODIFICATION ===================
  openEdit(user: User) {

    this.editData = {
      id: user.id,
      name: user.name,
      email: user.email,
      actif: user.actif,

      // On transforme roles[] → role:string
      role: user.roles && user.roles.length ? user.roles[0].name : ''

    };

    this.showEditModal = true;
  }

  closeEdit() { this.showEditModal = false; this.editData = {}; }

  submitEdit() {

  const payload: UserUpdate = {
    name: this.editData.name,
    email: this.editData.email,
    actif: this.editData.actif,
    role: this.editData.role   
  };

  console.log('Payload envoyé:', payload); 

  this.userService.update(this.editData.id, payload).subscribe({
    next: () => {
      this.showToastMessage('Utilisateur modifié avec succès', 'success');
      this.closeEdit();
      this.loadUsers();
    },
    error: (err) =>
      this.showToastMessage(
        err.error.message || 'Erreur lors de la modification',
        'error'
      )
  });
}


 // =================== CONFIRMATION ACTIVATION/DESACTIVATION ===================

showToggleModal = false;
toggleTarget: User | null = null;

confirmToggle(user: User) {
  this.toggleTarget = user;
  this.showToggleModal = true;
}

cancelToggle() {
  this.showToggleModal = false;
  this.toggleTarget = null;
}

performToggle() {
  if (!this.toggleTarget) return;

  this.userService.toggleActivation(this.toggleTarget.id).subscribe({
    next: () => {
      this.showToastMessage(
        `Utilisateur ${this.toggleTarget!.actif ? 'désactivé' : 'activé'} avec succès`,
        'success'
      );
      this.showToggleModal = false;
      this.toggleTarget = null;
      this.loadUsers();
    },
    error: () => this.showToastMessage('Erreur lors du changement de statut', 'error')
  });
}

 // =================== REINITIALISATION ===================
  // Ouvrir la modale
  confirmReset(user: User) {
    this.resetTarget = user;
    this.showResetModal = true;
  }

  // Annuler
  cancelReset() {
    this.showResetModal = false;
    this.resetTarget = null;
  }
    // Afficher toast réinitialisation
  showResetPasswordToast(user: User, password: string) {
    this.resetToastUser = user;
    this.resetToastPassword = password;
    this.showResetToast = true;

    // Toast visible 12 secondes
    setTimeout(() => this.showResetToast = false, 12000);
  }

  // Copier mot de passe dans le presse-papier
    copyPassword(password: string) {
    try {
      // Création d’un textarea temporaire
      const textarea = document.createElement('textarea');
      textarea.value = password;
      document.body.appendChild(textarea);

      textarea.select();
      textarea.setSelectionRange(0, 99999); // Pour mobile

      // Copier
      const successful = document.execCommand('copy');

      document.body.removeChild(textarea);

      if (successful) {
        this.showToastMessage('Mot de passe copié ! ', 'success');
      } else {
        this.showToastMessage('Impossible de copier le mot de passe', 'error');
      }
    } catch (err) {
      this.showToastMessage('Erreur lors de la copie', 'error');
      console.error(err);
    }
  }

  // Effectuer la réinitialisation
  performReset() {
  if (!this.resetTarget) return;

  this.userService.resetPassword(this.resetTarget.id).subscribe({
    next: (res) => {
      // Toast spécial
      this.showResetPasswordToast(res.user, res.password);

      this.showResetModal = false;
      this.resetTarget = null;
      this.loadUsers();
    },
    error: (err) => {
      this.showToastMessage(
        err.error.message || 'Erreur lors de la réinitialisation',
        'error'
      );
      this.showResetModal = false;
      this.resetTarget = null;
    }
  });
}




  // =================== TOAST ===================
  showToastMessage(message: string, type: 'success' | 'error' | 'info') {
    this.toastMessage = message;
    this.toastType = type;  
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }
}
