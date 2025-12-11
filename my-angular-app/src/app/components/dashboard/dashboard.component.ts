import { Component } from '@angular/core';
import { AuthService } from '../../auth/auth.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {
  user = this.auth.getUserProfile();

  constructor(private auth: AuthService) {}

  logout() { this.auth.logout(); }
}
