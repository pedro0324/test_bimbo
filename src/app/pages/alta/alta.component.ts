import { Component, inject, signal } from '@angular/core';
import { AppLayoutComponent } from '../../layout/app-layout/app-layout.component';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { FormUtils } from '../../utils/form-utils';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';
import { NotificationService } from '../../services/notification.service';
import { FormUserComponent } from '../../components/form-user/form-user.component';
import { User } from '../../interfaces/user.model';

@Component({
  selector: 'app-alta',
  imports: [AppLayoutComponent, ReactiveFormsModule, FormUserComponent],
  templateUrl: './alta.component.html',
})
export class AltaComponent {
  selectedUser = signal<User>({
    id: 0,
    name: 'Pedro Itzmoyol Toxqui',
    username: 'pedro1234',
    email: 'itzmoyotl.pedro@gmail.com',
    address: {
      street: 'Avenida Juarez',
      suite: '',
      city: 'Puebla',
      zipcode: '',
      geo: {
        lat: '',
        lng: '',
      },
    },
    phone: '',
    website: '',
    company: {
      name: 'PedroTIC',
      catchPhrase: '',
      bs: '',
    },
  });
}
