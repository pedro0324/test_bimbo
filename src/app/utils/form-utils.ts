import { FormGroup, ValidationErrors } from '@angular/forms';
import { DataUtils } from './data-utils';

export class FormUtils {
  static namePattern = '^(^$[a-zA-Z]+) ([a-zA-Z]+)$';
  static emailPattern = '^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,4}$';
  static notOnlySpacesPattern = '^[a-zA-Z0-9]+$';
  static phoneLength = 10;

  static getTextError(errors: ValidationErrors) {
    for (const key of Object.keys(errors)) {
      switch (key) {
        case 'required':
          return 'Este campo es requerido';
        case 'minlength':
          return `Minimo de ${errors['minlength'].requiredLength} caracteres`;
        case 'min':
          return `Valor minimo de ${errors['min'].min} `;
        case 'email':
          return `El valor ingresado no es un correo electronico`;
        case 'pattern':
          if (errors['pattern'].requiredPattern === FormUtils.emailPattern) {
            return 'El correo electronico no es permitido';
          }
          if (errors['pattern'].requiredPattern === FormUtils.namePattern) {
            return 'Necesita ingresar un nombre y apellido';
          }
          return 'Error de patron contra expresion regular';

        case 'phoneLength':
          const required = errors['phoneLength'].requiredLength;
          return `Debe ingresar un número de teléfono válido de ${required} dígitos.`;
        default:
          return `Error de validacion no controlado ${key}`;
      }
    }

    return null;
  }

  static isValidField(form: FormGroup, fieldName: string): boolean | null {
    return (
      !!form.controls[fieldName].errors && form.controls[fieldName].touched
    );
  }

  static getFieldError(form: FormGroup, fieldName: string): string | null {
    if (!form.controls[fieldName]) return null;
    const errors = form.controls[fieldName].errors ?? {};

    return FormUtils.getTextError(errors);
  }

  static validatePhoneLength(length: number) {
    return (control: { value: string }): ValidationErrors | null => {
      const value = control.value;
      if (!value) {
        return null;
      }
      const cleanedPhone = DataUtils.cleanAndValidatePhone(value);
      if (!cleanedPhone || cleanedPhone.length !== length) {
        return {
          phoneLength: {
            requiredLength: length,
            actualLength: cleanedPhone ? cleanedPhone.length : 0,
          },
        };
      }

      return null; // Válido
    };
  }
}
