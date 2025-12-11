import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ThemeService } from 'src/app/auth/theme.service';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent {
  form: FormGroup;
  submitted = false;
  success = '';

  constructor(private fb: FormBuilder, public theme: ThemeService) {
    this.form = this.fb.group({ email: ['', [Validators.required, Validators.email]] });
  }

  onSubmit() {
    this.submitted = true;
    if (this.form.invalid) return;
    // simulate email send
    setTimeout(() => this.success = 'If this email exists, a reset link was sent.', 600);
  }
}
