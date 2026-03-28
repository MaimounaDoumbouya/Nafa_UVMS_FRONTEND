import { Component, OnInit, HostListener } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../core/auth/auth';
import { Router } from '@angular/router';
import { PermissionService } from '../../core/services/permission';

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
  ],
  templateUrl: './main-layout.html',
  styleUrls: ['./main-layout.css']
})
export class MainLayoutComponent implements OnInit {

  permissions: any = {}

  isDeblocageOpen = false;
  isSettingsOpen = false;
  isSidebarOpen = false;

  // Modal logout
  showLogoutModal = false;

  // Menu utilisateur
  showUserMenu = false;

  // Info utilisateur
  user: any = {};

  constructor(

    private auth: AuthService, 
    private router: Router,
    private permissionService: PermissionService

  ) {}

  ngOnInit() {

    this.user = this.auth.getUser();
    if (!this.user.roles) {
      this.user.roles = this.user.role ? [this.user.role] : [];
    }

      
    this.permissionService.loadPermissions().subscribe({
      next: (res: any) => {
        this.permissions = res;
        this.permissionService.setPermissions(res);
      },
      error: (err) => {
        console.error('Erreur permissions', err);
      }
    });
  }

  // ------------------ LOGOUT ------------------
  logout() {
    this.showLogoutModal = true;
  }

  cancelLogout() {
    this.showLogoutModal = false;
  }

  confirmLogout() {
    this.showLogoutModal = false;
    this.auth.logout();
  }

  // ------------------ USER MENU ------------------
  toggleUserMenu() {
    this.showUserMenu = !this.showUserMenu;
  }

  goToProfile() {
    this.showUserMenu = false;
    this.router.navigate(['/profil']); // adapte le path si besoin
  }

  // Ferme le menu si clic à l'extérieur
  @HostListener('document:click', ['$event'])
  clickOutside(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.relative')) {
      this.showUserMenu = false;
    }
  }

  // ------------------ SIDEBAR ------------------
  toggleSettings() { this.isSettingsOpen = !this.isSettingsOpen; }
  toggleSidebar() { this.isSidebarOpen = !this.isSidebarOpen; }
  closeSidebarOnMobile() { if (window.innerWidth < 768) this.isSidebarOpen = false; }
  toggleDeblocage() { this.isDeblocageOpen = !this.isDeblocageOpen; }

}
