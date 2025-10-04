import {
  Component,
  OnInit,
  inject,
  signal,
  computed,
  ViewChild,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import { DataService } from '../../services/data.service';
import { FormUserComponent } from '../../components/form-user/form-user.component';
import { User } from '../../interfaces/user.model';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-list-module',
  templateUrl: './list-module.component.html',
  imports: [FormUserComponent],
})
export class ListModuleComponent implements OnInit {
  @ViewChild('editForm') editFormComponent!: FormUserComponent;

  private dataService = inject(DataService);
  auth = inject(AuthService);

  allUsers = signal<User[]>([]);
  public selectedUser = signal<User | null>(null);
  filterText = signal('');

  filteredUsers = computed(() => {
    const text = this.filterText().toLowerCase().trim();
    const users = this.allUsers();

    if (!text) {
      return users; // Si no hay texto de filtro, devuelve todos los usuarios
    }

    return users.filter(
      (user) =>
        user.name.toLowerCase().includes(text) ||
        user.email.toLowerCase().includes(text) ||
        user.username.toLowerCase().includes(text)
    );
  });

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.dataService.getUsers().subscribe({
      next: (data) => {
        this.allUsers.set(data);
      },
      error: (err) => {
        console.error('Error al cargar los usuarios:', err);
      },
    });
  }

  onFilterChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.filterText.set(value);
  }

  onEditUser(user: User): void {
    this.dataService.getUserById(user.id).subscribe((userData) => {
      if (userData) {
        this.selectedUser.set(userData);
      } else {
        this.selectedUser.set(null);
      }
    });

    const modal = document.getElementById(
      'edit_user_modal'
    ) as HTMLDialogElement;
    if (modal) {
      modal.showModal();
    }
  }

  onSaveEdit(): void {
    console.log('Guardando edición para el usuario:', this.selectedUser());
    const modal = document.getElementById(
      'edit_user_modal'
    ) as HTMLDialogElement;
    if (modal) {
      modal.close();
    }

    this.selectedUser.set(null);
  }
}
