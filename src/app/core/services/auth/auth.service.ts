import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { LoginForm } from '../../models/input/login-form';
import { AuthResponse } from '../../models/output/response';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }
  
  login(loginForm: LoginForm) {
    return this.http.post<AuthResponse>(`${this.baseUrl}auth/login`, loginForm);
  }

  isLoggedIn() {
    const token = localStorage.getItem('token');
    if(!token) {
      return false;
    }
    const exipiry = this.extractExpiry(token);
    return exipiry > Date.now();
  }

  extractRole(token: String) {
    const payloadJson = JSON.parse(atob(token.split('.')[1]));
    const rawRole = payloadJson.role;
    return rawRole.match(/\[ROLE_(.+?)\]/)?.[1].toLowerCase();
  }

  extractExpiry(token: String) {
    const payloadJson = JSON.parse(atob(token.split('.')[1]));
    return payloadJson.exp * 1000;
  }
}
