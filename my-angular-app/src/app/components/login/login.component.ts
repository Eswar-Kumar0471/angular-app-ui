import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { AuthService } from '../../auth/auth.service';
import { ThemeName, ThemeService } from 'src/app/auth/theme.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  form: FormGroup;
  loading = false;
  showPassword = false;
  themes: ThemeName[];

  errorMessage = '';

  constructor(private fb: FormBuilder, public theme: ThemeService, private auth: AuthService) {
    this.form = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3)]],
      password: ['', [Validators.required]],
      remember: [false]
    });
    this.themes = this.theme.available;
  }

  get f(): { [key: string]: AbstractControl } { return this.form.controls; }

  togglePassword() { this.showPassword = !this.showPassword; }

  changeTheme(name: string) {
    if (this.themes.includes(name as ThemeName)) this.theme.setTheme(name as ThemeName);
    else this.theme.setTheme('fed');
  }

  onSubmit() {
    this.errorMessage = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    const { username, password, remember } = this.form.value;
    this.auth.loginWithCredentials(username, password, remember).subscribe({
      next: () => { this.loading = false; },
      error: (err) => { this.loading = false; this.errorMessage = err?.message || 'Login failed'; }
    });
  }

  ssoLogin() {
    if (this.auth.initSsoLogin) this.auth.initSsoLogin();
  }
}
