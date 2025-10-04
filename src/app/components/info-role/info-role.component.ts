import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import { AuthService } from '../../services/auth.service';
import { TranslatePipe, TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-info-role',
  templateUrl: './info-role.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [TranslatePipe],
})
export class InfoRoleComponent implements OnInit {
  auth = inject(AuthService);

  private translateService = inject(TranslateService);

  ngOnInit() {
    // 1. Añadir idiomas disponibles
    this.translateService.addLangs(['es', 'en']);

    // 2. Establecer el idioma predeterminado (o usar el del navegador)
    const browserLang = this.translateService.getBrowserLang();
    this.translateService.use(browserLang?.match(/es|en/) ? browserLang : 'es');
  }

  changeLang(lang: string) {
    this.translateService.use(lang);
  }
}
