import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-forgot-password',
  standalone: true,
  imports: [
    FormsModule,
    RouterModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './forgot-password.html',
  styleUrl: './forgot-password.css'
})
export class ForgotPasswordComponent {

  emailData = {
    email: ''
  };

  constructor(private authService: AuthService, private router: Router) {}

  verifyEmail() {

    this.authService.forgotPassword(this.emailData).subscribe({
      next: (res: any) => {
        alert("Email verified. Reset your password.");
        this.router.navigate(['/reset-password']);
      },
      error: (err: any) => {
        alert("User not found");
      }
    });

  }

}
