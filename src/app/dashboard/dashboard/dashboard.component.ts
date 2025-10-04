import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth.service';

import { AppLayoutComponent } from '../../layout/app-layout/app-layout.component';
import { InfoRoleComponent } from '../../components/info-role/info-role.component';
import { ListModuleComponent } from '../../components/list-module/list-module.component';

@Component({
  selector: 'app-dashboard',
  imports: [ListModuleComponent, AppLayoutComponent, InfoRoleComponent],
  templateUrl: './dashboard.component.html',
})
export class DashboardComponent {
  auth = inject(AuthService);
}
