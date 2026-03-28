import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

import { AuthService } from '../../../core/auth/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrls: ['./login.css']
})
export class LoginComponent {

  currentYear = new Date().getFullYear();

  showToast = false;
  toastMessage = '';
  toastType: 'success' | 'error' | 'info' = 'success';


  email = '';
  password = '';
  loading = false;
  error = '';

  constructor(
    private auth: AuthService,
    private router: Router
  ) {}

 login() {
  this.loading = true;
  this.error = '';

  this.auth.login(this.email, this.password)
    .subscribe({
      next: (res: any) => {
        this.loading = false;

        // Vérifie si l'utilisateur est actif (si le backend renvoie cette info)
        if (res.user && res.user.actif === false) {
          this.showToastMessage(
            'Votre compte est désactivé. Contactez un administrateur.',
            'error'
          );
          return; // Empêche la navigation
        }

        // Connexion réussie pour un utilisateur actif
        this.showToastMessage('Connexion réussie !', 'success'); 

        setTimeout(() => {
          this.router.navigate(['/dashboard']);
        }, 500);
      },
      error: (err) => {
        this.loading = false;

        // Vérifie si le backend a renvoyé un statut 403 ou message spécifique
        if (err.status === 403 && err.error?.message) {
          this.showToastMessage(err.error.message, 'error');
        } else {
          this.showToastMessage('Email ou mot de passe incorrect', 'error');
        }
      }
    });
}


  showToastMessage(message: string, type: 'success' | 'error' | 'info' = 'success') {
    this.toastMessage = message;
    this.toastType = type;
    this.showToast = true;

    setTimeout(() => this.showToast = false, 5000); 
  }


}
