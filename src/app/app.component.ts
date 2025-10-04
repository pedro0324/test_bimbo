import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ToastComponent } from './components/toast/toast.component';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ToastComponent],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css',
})
export class AppComponent {
  title = 'test-bimbo';

  private translateService = inject(TranslateService);

  ngOnInit() {
    // 1. Añadir idiomas disponibles
    this.translateService.addLangs(['es', 'en']);

    // 2. Establecer el idioma predeterminado (o usar el del navegador)
    const browserLang = this.translateService.getBrowserLang();
    this.translateService.setDefaultLang('es');
    this.translateService.use(browserLang?.match(/es|en/) ? browserLang : 'es');
  }

  changeLang(lang: string) {
    this.translateService.use(lang);
  }
}
