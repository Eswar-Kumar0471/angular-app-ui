import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ThemeService } from 'src/app/auth/theme.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  form: FormGroup;
  loading = false;
  error = '';
  success = '';

  constructor(private fb: FormBuilder, public theme: ThemeService) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3)]],
      username: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirm: ['', [Validators.required]]
    }, { validators: this.passwordsMatch });
  }

  passwordsMatch(fg: FormGroup) {
    return fg.get('password')?.value === fg.get('confirm')?.value ? null : { mismatch: true };
  }

  onSubmit() {
    this.error = '';
    this.success = '';
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    this.loading = true;
    // Replace with API call; here we simulate success
    setTimeout(() => {
      this.loading = false;
      this.success = 'Registration successful — please login.';
    }, 700);
  }

  // inside the component class
get controls(): { [key: string]: AbstractControl } {
  return this.form.controls;
}

get formErrors(): { [key: string]: any } | null {
  return this.form.errors;
}

}
