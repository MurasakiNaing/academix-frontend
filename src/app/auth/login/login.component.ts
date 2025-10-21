import { Component } from '@angular/core';
import { AuthService } from '../../core/services/auth/auth.service';
import { FormControl, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { LoginForm } from '../../core/models/input/login-form';

@Component({
  selector: 'app-login',
  imports: [ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(private authService: AuthService, private router: Router) { }

  loginForm: FormGroup = new FormGroup({
    username: new FormControl('', { validators: [Validators.required] }),
    password: new FormControl('', { validators: [Validators.required] })
  });

  login() {
    if (this.loginForm.valid) {
      const loginDto: LoginForm = this.loginForm.value;
      this.authService.login(loginDto).subscribe({
        next: (res) => {
          localStorage.setItem('token', res.token);
          var role = this.authService.extractRole(res.token);
          this.router.navigate([`/${role}`]);
        },
        error: (err) => {
          console.error(err);
          alert('Invalid username or password');
        }
      })
    }
  }

  ngOnInit() {
    if(this.authService.isLoggedIn()) {
      const token = localStorage.getItem('token');
      const role = this.authService.extractRole(token!);
      this.router.navigate([`/${role}`]);
    }
  }

}
