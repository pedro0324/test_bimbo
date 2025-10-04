import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { AppLayoutComponent } from '../../layout/app-layout/app-layout.component';
import { DataService } from '../../services/data.service';
import { NotificationService } from '../../services/notification.service';
import { User } from '../../interfaces/user.model';
import { UpperCasePipe } from '@angular/common';
import { PhoneFormatPipe } from '../../pipes/phone-format.pipe';

@Component({
  selector: 'app-destacados',
  imports: [AppLayoutComponent, UpperCasePipe, PhoneFormatPipe],
  templateUrl: './destacados.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DestacadosComponent implements OnInit {
  users = inject(DataService);
  private notificationService = inject(NotificationService);

  public featuredUsers = signal<User[]>([]);

  ngOnInit(): void {
    this.loadFeaturedUsers();
  }

  loadFeaturedUsers(): void {
    this.users.getFeaturedUsers().subscribe((users) => {
      this.featuredUsers.set(users);
    });
  }

  onRemoveFeatured(user: User): void {
    if (!user.id) return;

    this.users.toggleFeatured(user.id).subscribe({
      next: (newState) => {
        if (newState === false) {
          this.notificationService.showWarning(
            `"${user.name}" ha sido quitado de Destacados.`
          );

          this.featuredUsers.update((users) =>
            users.filter((u) => u.id !== user.id)
          );
        }
      },
      error: () => {
        this.notificationService.showError(
          'Error al cambiar el estado de destacado.'
        );
      },
    });
  }
}
