import { Component, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common'; //imported some core dependencies like common module for smooth form handling
import { ApiService } from '../services/api.service';

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink],
  templateUrl: './registration.component.html',
  styleUrl: './registration.component.css',
})
export class RegistrationComponent {
  // Inject Angular services using the modern inject() function
  private fb = inject(FormBuilder);
  private router = inject(Router);
  private api = inject(ApiService); // i injected the API service

  isLoading = false;
  errorMessage = '';
  showPassword = false;

  // Initialize the registration form with Full Name, Email, Username, and Password
  registerForm = this.fb.group({
    fullName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    username: [
      '',
      [
        Validators.required,
        Validators.minLength(3),
        // Optional: only allow letters, numbers, and underscores
        Validators.pattern('^[a-zA-Z0-9_]+$'),
      ],
    ],
    password: ['', [Validators.required, Validators.minLength(8)]], // i changed the password length from 6 to 8
  });

  // Handle form submission
  onRegister(): void {
    // Trigger validation messages if the user submits an incomplete form
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    /* Real call to backend via ApiService. next = success, error = rejected. i replaced the fake API simulation with real backend call 
  via api service  */
    this.api.register(this.registerForm.value).subscribe({
      next: () => {
        this.isLoading = false;
        this.router.navigate(['/login']);
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Server error, try again';
      },
    });
  }
}
