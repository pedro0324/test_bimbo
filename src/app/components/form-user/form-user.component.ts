import {
  ChangeDetectionStrategy,
  Component,
  inject,
  Input,
  OnChanges,
  SimpleChanges,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { NotificationService } from '../../services/notification.service';
import { FormUtils } from '../../utils/form-utils';
import { DataService } from '../../services/data.service';
import { Router } from '@angular/router';
import { User } from '../../interfaces/user.model';

@Component({
  selector: 'app-form-user',
  imports: [ReactiveFormsModule],
  templateUrl: './form-user.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormUserComponent implements OnChanges {
  private fb = inject(FormBuilder);
  private notificationService = inject(NotificationService);
  formUtils = FormUtils;
  users = inject(DataService);
  router = inject(Router);

  @Input() userToEdit: User | null = null;
  @Input() isEditMode: boolean = false;

  myForm: FormGroup = this.fb.group({
    name: ['Pedro Itzmoyotl Toxqui', [Validators.required]],
    username: [
      'pedro321',
      [
        Validators.required,
        Validators.minLength(3),
        Validators.pattern(FormUtils.notOnlySpacesPattern),
      ],
    ],
    email: [
      'itzmoyotl.pedro@gmail.com',
      [Validators.required, Validators.pattern(FormUtils.emailPattern)],
    ],
    phone: ['', [this.formUtils.validatePhoneLength(10)]],
    website: [''],
    address: this.fb.group({
      street: ['Juarez', Validators.required],
      suite: [''],
      city: ['PUEBLA', Validators.required],
      zipcode: [''],
      geo: this.fb.group({
        lat: [''],
        lng: [''],
      }),
    }),
    company: this.fb.group({
      name: ['PedroTIC', Validators.required],
      catchPhrase: [''],
      bs: [''],
    }),
  });

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['userToEdit'] && this.userToEdit) {
      this.populateForm(this.userToEdit);
    }
  }

  populateForm(user: User): void {
    this.myForm.patchValue({
      name: user.name,
      username: user.username,
      email: user.email,
      phone: user.phone,
      website: user.website,
      address: user.address,
      company: user.company,
    });
  }

  onSubmit() {
    if (this.myForm.invalid) {
      this.myForm.markAllAsTouched();
      return;
    }
    const dataToSend = this.myForm.getRawValue();

    if (this.isEditMode && this.userToEdit) {
      // Lógica de Edición
      const updatedUser: User = { ...this.userToEdit, ...dataToSend };

      this.users.updateUser(updatedUser).subscribe(() => {
        this.closeModal();
        this.notificationService.showSuccess(
          `¡Edición Exitosa! El usuario "${updatedUser.name}" ha sido actualizado.`
        );
      });
    } else {
      // Lógica de Alta
      this.users.addUser(dataToSend).subscribe(() => {
        this.closeModal();
        this.notificationService.showSuccess(
          `¡Alta Exitosa! El usuario "${dataToSend.name}" ha sido registrado.`
        );
        this.router.navigate(['/dashboard']);
      });
    }
  }

  onToggleFeatured() {
    this.users.toggleFeatured(this.userToEdit!.id).subscribe(() => {
      this.notificationService.showSuccess(
        `El usuario "${this.userToEdit!.name}" ha sido destacado.`
      );
      this.router.navigate(['/destacados']);
    });
  }

  onDeleteUser() {
    this.users.deleteUser(this.userToEdit!.id).subscribe(() => {
      // Abrir el modal usando la API nativa de HTML <dialog>
      this.closeModal();
      this.notificationService.showWarning(
        `¡Alta Exitosa! El usuario "${this.userToEdit?.name}" ha sido eliminado.`
      );
      this.router.navigate(['/dashboard']);
    });
  }

  closeModal() {
    const modal = document.getElementById(
      'edit_user_modal'
    ) as HTMLDialogElement;
    if (modal) {
      modal.close();
    }
  }
}
