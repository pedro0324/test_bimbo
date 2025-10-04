import { FormUtils } from './form-utils';

export class DataUtils {
  /**
   * Limpia una cadena para dejar solo dígitos y valida si tiene exactamente 10 caracteres.
   * @param value La cadena de teléfono (ej: "1-770-736-8031 x56442").
   * @returns El número limpio de 10 dígitos o null si no es válido.
   */
  static cleanAndValidatePhone(
    value: string | null | undefined
  ): string | null {
    if (!value) {
      return null;
    }

    const cleaned = value.replace(/\D/g, '');
    const requiredLength = FormUtils.phoneLength;

    if (cleaned.length > requiredLength) {
      return cleaned;
    }

    if (cleaned.length === requiredLength) {
      return cleaned;
    }

    return null;
  }
}
