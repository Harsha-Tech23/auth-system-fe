import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-reset-password',
  standalone: true,
  imports: [
    FormsModule,
    RouterModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.css'
})
export class ResetPasswordComponent {

  resetData = {
    email: '',
    newPassword: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  updatePassword() {

    this.authService.resetPassword(this.resetData).subscribe({
      next: (res: any) => {
        alert("Password updated successfully");
        this.router.navigate(['/']);
      },
      error: (err: any) => {
        alert("Password reset failed");
      }
    });

  }

}
