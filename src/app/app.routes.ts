import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { RoleGuard } from './services/roles.guard';

import { LoginComponent } from './pages/login/auth-login.component';
import { AltaComponent } from './pages/alta/alta.component';
import { DestacadosComponent } from './pages/destacados/destacados.component';
import { DashboardComponent } from './pages/dashboard/dashboard.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  {
    path: 'dashboard',
    component: DashboardComponent,
    canActivate: [RoleGuard],
    data: { role: ['manager', 'coordinator'] },
  },
  {
    path: 'alta',
    component: AltaComponent,
    canActivate: [RoleGuard],
    data: { role: ['manager', 'coordinator'] },
  },
  {
    path: 'destacados',
    component: DestacadosComponent,
    canActivate: [RoleGuard],
    data: { role: ['manager'] },
  },
  { path: '', redirectTo: '/login', pathMatch: 'full' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
