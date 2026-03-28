import { Routes } from '@angular/router';

import { LoginComponent } from './features/auth/login/login';
import { DashboardComponent } from './features/dashboard/dashboard/dashboard';
import { UsersComponent } from './features/users/users/users';
import { PartenaireComponent } from './features/partners/partners/partners';
import { CommandeUvComponent } from './features/orders/orders/orders';
import { DeblocageGlobalComponent } from './features/unlocks/unlocks/unlocks';
import { LogsComponent } from './features/logs/logs/logs';
import { GestionUvComponent } from './features/gestion-uv/gestion-uv/gestion-uv';
import { ReceptionComponent } from './features/receptions/receptions/receptions';
import { ParametresComponent } from './features/parametres/parametres';
import { BanqueComponent } from './features/banque/banque';
import { ModePaiementComponent } from './features/mode-paiement/mode-paiement';
import { DeblocageComponent } from './features/deblocage/deblocage/deblocage';
import { UnlockDetailComponent } from './features/unlock-detail/unlock-detail/unlock-detail';
import { ProfilComponent } from './features/profil/profil';

import { MainLayoutComponent } from './layout/main-layout/main-layout';
import { authGuard } from './core/auth/auth-guard';


export const routes: Routes = [

  // LOGIN
  {
    path: 'login',
    component: LoginComponent
  },

  // LAYOUT
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [authGuard],

    children: [

      { path: 'dashboard', component: DashboardComponent },
      {
        path: 'gestion-uv',
        component: GestionUvComponent,

        children: [

          { path: 'commandes', component: CommandeUvComponent },

          { path: 'receptions', component: ReceptionComponent },

          // Par défaut → page gestion uv
          { path: '', redirectTo: 'commandes', pathMatch: 'full' }

        ]
      },
      {
        path: 'deblocages',
        component: DeblocageComponent,
        children: [

          { path: 'global', component: DeblocageGlobalComponent },

          { path: 'details', component: UnlockDetailComponent },

          { path: '', redirectTo: 'global', pathMatch: 'full' }

        ]
      },

      { path: 'partenaires', component: PartenaireComponent },

      {
        path: 'parametres',
        component: ParametresComponent,
        children: [

          { path: 'users', component: UsersComponent },

          { path: 'logs', component: LogsComponent },

          { path: 'modes-paiement', component: ModePaiementComponent },

          { path: 'banques', component: BanqueComponent },

          { path: '', redirectTo: 'utilisateurs', pathMatch: 'full' }

        ]
      },

      {path: 'profil', component: ProfilComponent},
   

      { path: 'logs', component: LogsComponent },

      { path: '', redirectTo: 'dashboard', pathMatch: 'full' }

    ]
  },

  { path: '**', redirectTo: 'login' }

];
