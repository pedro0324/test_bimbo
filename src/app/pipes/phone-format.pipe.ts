import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'phoneFormat',
})
export class PhoneFormatPipe implements PipeTransform {
  /**
   * Transforma el número de teléfono limpio (ej: "7707368031") al formato: +52 77-07-36-80-31
   * @param value La cadena de 10 dígitos (o null).
   * @returns La cadena formateada o un string vacío.
   */
  transform(value: string | null | undefined): string {
    if (!value || value.length !== 10) {
      return '';
    }

    const digits = value;

    const formattedBody = digits.replace(/(.{2})/g, '$1-');

    return `+52 ${formattedBody.slice(0, -1)}`;
  }
}
