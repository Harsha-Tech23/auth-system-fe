import { Component } from '@angular/core';
import { AuthService } from '../../services/auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-signup',
  standalone: true,
  imports: [
    FormsModule,
    RouterModule,
    MatCardModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.css'
})
export class SignupComponent {

  user = {
    name: '',
    email: '',
    password: '',
    createdDate: new Date()
  };

  constructor(private authService: AuthService, private router: Router) {}

  register() {

    this.authService.register(this.user).subscribe({
      next: (res: any) => {
        alert("Registration successful");
        this.router.navigate(['/']);
      },
      error: (err: any) => {
        console.error(err);
        alert("Registration failed");
      }
    });

  }

}