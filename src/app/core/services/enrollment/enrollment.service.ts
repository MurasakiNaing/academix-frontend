import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class EnrollmentService {
  
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

    getStudentEnrollmentId(classId: number) {
    return this.http.get<number>(`${this.baseUrl}student/enrollment/${classId}`);
  }
}
