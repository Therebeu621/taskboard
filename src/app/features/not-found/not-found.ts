import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../core/services/auth/auth';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [CommonModule, RouterModule, MatCardModule, MatButtonModule],
  templateUrl: './not-found.html',
  styleUrl: './not-found.scss'
})
export class NotFoundComponent {
  private router = inject(Router);
  authService = inject(AuthService);

  goBackHome() {
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/tasks']);
      return;
    }
    this.router.navigate(['/login']);
  }
}
