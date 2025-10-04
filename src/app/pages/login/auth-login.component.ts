import { Component, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './auth-login.component.html',
})
export class LoginComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  username = signal('');
  password = signal('');
  error = signal('');

  onLogin() {
    if (this.auth.login(this.username(), this.password())) {
      this.router.navigate(['/dashboard']);
    } else {
      this.error.set('Usuario o contraseña incorrectos');
    }
  }
}
