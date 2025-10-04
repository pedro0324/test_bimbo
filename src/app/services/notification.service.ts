import { Injectable, signal } from '@angular/core';

export interface Toast {
  message: string;
  type: 'success' | 'error' | 'warning' | 'info';
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  public currentToast = signal<Toast | null>(null);

  private duration = 3000;

  showToast(message: string, type: Toast['type'] = 'success'): void {
    this.currentToast.set({ message, type });

    setTimeout(() => {
      this.currentToast.set(null);
    }, this.duration);
  }

  showSuccess(message: string): void {
    this.showToast(message, 'success');
  }

  showError(message: string): void {
    this.showToast(message, 'error');
  }

  showWarning(message: string): void {
    this.showToast(message, 'warning');
  }
}
