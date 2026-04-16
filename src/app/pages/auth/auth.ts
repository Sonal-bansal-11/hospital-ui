import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './auth.html',
  styleUrls: ['./auth.css']
})
export class AuthComponent implements OnInit {
  isLoginMode = true;
  authForm!: FormGroup;

  // Inject the AuthService
  constructor(
    private fb: FormBuilder, 
    private router: Router,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    // If they already have a token, auto-redirect to dashboard
    if (this.authService.isAuthenticated()) {
      this.router.navigate(['/dashboard']);
    }
    this.initForm();
  }

  toggleMode() {
    this.isLoginMode = !this.isLoginMode;
    this.initForm(); 
  }

  initForm() {
    if (this.isLoginMode) {
      this.authForm = this.fb.group({
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]]
      });
    } else {
      this.authForm = this.fb.group({
        name: ['', Validators.required],
        email: ['', [Validators.required, Validators.email]],
        password: ['', [Validators.required, Validators.minLength(6)]],
        age: ['', Validators.required],
        gender: ['Male', Validators.required],
        contact: ['', Validators.required]
      });
    }
  }

  onSubmit() {
    if (this.authForm.invalid) return;

    if (this.isLoginMode) {
      this.authService.login(this.authForm.value).subscribe({
        next: (res) => {
          console.log('Login Success!', res);
          this.router.navigate(['/dashboard']);
        },
        error: (err) => {
          alert('Login failed: ' + (err.error.message || 'Invalid credentials'));
          console.error(err);
        }
      });
    } else {
      this.authService.register(this.authForm.value).subscribe({
        next: (res) => {
          alert('Registration successful! Please sign in.');
          this.toggleMode(); // Switch back to login form
        },
        error: (err) => {
          alert('Registration failed: ' + (err.error.message || 'Error occurred'));
          console.error(err);
        }
      });
    }
  }
}