import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({ selector: 'app-login', templateUrl: './login.component.html' })
export class LoginComponent {
  email = '';
  password = '';
  constructor(private auth: AuthService, private router: Router) { }
  login() {
    this.auth.login({ email: this.email, password: this.password }).subscribe((res: any) => {
      this.auth.saveToken(res.token);
      this.router.navigate(['/']);
    }, err => alert(err.error.message || 'Login failed'));
  }
}
