import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { IdleService } from './core/services/idle';
import { AuthService } from './core/auth/auth';
import { PermissionService } from './core/services/permission'; // ton service de permissions

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent {

  showLogoutModal = false;
  countdown = 0;

  constructor(
    private idleService: IdleService, 
    private authService: AuthService,
    private permissionService: PermissionService 
  ) {}

  ngOnInit() {
    // --- Logique du IdleService ---
    this.idleService.startMonitoring(
      () => this.logout(),
      (count: number) => this.showCountdown(count)
    );

  
    this.permissionService.loadPermissions().subscribe({
      next: (data: any) => this.permissionService.setPermissions(data),
      error: (err) => console.error('Erreur lors du chargement des permissions', err)
    });
  }

  showCountdown(count: number) {
    this.countdown = count;
    this.showLogoutModal = count > 0;
  }

  cancelLogout() {
    this.idleService.cancelCountdown();
  }

  logout() {
    this.authService.logout();
    this.showLogoutModal = false;
  }
}
