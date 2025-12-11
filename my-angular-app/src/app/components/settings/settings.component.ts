import { Component } from '@angular/core';
import { ThemeName, ThemeService } from 'src/app/auth/theme.service';

@Component({
  selector: 'app-settings',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.scss']
})
export class SettingsComponent {
  themes: ThemeName[] = ['fed','patriotic','dark','light'];
  constructor(public theme: ThemeService) {}

  changeTheme(v: string) { this.theme.setTheme(v as ThemeName); }
}
