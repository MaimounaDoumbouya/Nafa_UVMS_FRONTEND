import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ProfileService, UserProfile, PasswordData } from '../../core/services/profile';

@Component({
  selector: 'app-profil',
  templateUrl: './profil.html',
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class ProfilComponent implements OnInit {

  user: UserProfile = { name: '', email: '', role: '' };
  password: PasswordData = { current_password: '', new_password: '', confirm_password: '' };

  // Toast
  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'info';

  // Modal confirmation
  showConfirmModal = false;
  confirmAction: () => void = () => {};
  confirmMessage = '';

  constructor(private profileService: ProfileService) {}

  ngOnInit(): void {
    this.loadProfile();
  }

  // ======= Charger le profil =======
  loadProfile(): void {
    this.profileService.getProfile().subscribe({
      next: (res: UserProfile) => this.user = res,
      error: () => this.showToastMessage('Erreur lors du chargement du profil', 'error')
    });
  }

  // ======= Mettre à jour le profil =======
  updateProfile(): void {
    this.confirmMessage = 'Voulez-vous vraiment mettre à jour vos informations ?';
    this.confirmAction = () => {
      this.profileService.updateProfile(this.user).subscribe({
        next: () => this.showToastMessage('Profil mis à jour avec succès', 'success'),
        error: (err) => this.showToastMessage(err.error?.message ?? 'Erreur lors de la mise à jour', 'error')
      });
    };
    this.showConfirmModal = true;
  }

  // ======= Changer le mot de passe =======
  changePassword(): void {
    if (this.password.new_password !== this.password.confirm_password) {
      this.showToastMessage('Le nouveau mot de passe et sa confirmation ne correspondent pas', 'error');
      return;
    }

    this.confirmMessage = 'Voulez-vous vraiment changer votre mot de passe ?';
    this.confirmAction = () => {
      this.profileService.changePassword(this.password).subscribe({
        next: () => {
          this.showToastMessage('Mot de passe changé avec succès', 'success');
          this.password = { current_password: '', new_password: '', confirm_password: '' };
        },
        error: (err) => this.showToastMessage(err.error?.message ?? 'Erreur lors du changement de mot de passe', 'error')
      });
    };
    this.showConfirmModal = true;
  }

  // ======= Toast =======
  showToastMessage(message: string, type: 'success' | 'error' | 'info'): void {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;
    setTimeout(() => this.showToast = false, 3000);
  }

  // ======= Modal =======
  cancelConfirm(): void {
    this.showConfirmModal = false;
    this.confirmAction = () => {};
    this.confirmMessage = '';
  }

  confirm(): void {
    this.showConfirmModal = false;
    this.confirmAction();
  }
}
