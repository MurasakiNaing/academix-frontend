import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProfileImageService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getProfileImage(id: number, role: 'student' | 'teacher') {
    return this.http.get(`${this.baseUrl}profile/${role}/${id}`, { responseType: 'blob' });
  }
}
