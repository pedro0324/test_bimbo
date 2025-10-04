import { Injectable, signal, computed } from '@angular/core';
import { HttpClient } from '@angular/common/http';

export interface User {
  id: number;
  name: string;
  username: string;
  email: string;
  password: string;
  role: 'manager' | 'coordinator';
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private users = signal<User[]>([]);
  private currentUserSignal = signal<User | null>(null);

  readonly currentUser = computed(() => this.currentUserSignal());
  role = computed(() => this.currentUserSignal()?.role);

  constructor(private http: HttpClient) {
    this.loadUsers();
    // restaurar sesión si existe
    const saved = localStorage.getItem('user');
    if (saved) {
      this.currentUserSignal.set(JSON.parse(saved));
    }
  }

  private loadUsers() {
    this.http.get<User[]>('assets/users.json').subscribe((users) => {
      this.users.set(users);
    });
  }

  login(username: string, password: string): boolean {
    const user = this.users().find(
      (u) => u.username === username && u.password === password
    );
    if (user) {
      this.currentUserSignal.set(user);
      localStorage.setItem('user', JSON.stringify(user));
      return true;
    }
    return false;
  }

  logout() {
    this.currentUserSignal.set(null);
    localStorage.removeItem('user');
  }

  hasRole(role: 'manager' | 'coordinator'): boolean {
    return this.role() === role;
  }
}
