import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { StudentRegistrationMetadata } from '../../models/output/metadata-response';
import { RegisterStudentForm, RegisterTeacherForm } from '../../models/input/register-form';
import { environment } from '../../../environment/environment';
import { RegisterResponse } from '../../models/output/response';

@Injectable({
  providedIn: 'root'
})
export class RegisterService {

  baseUrl = environment.baseUrl;
  
  constructor(private http: HttpClient) { }

  getStudentMetadata() {
    return this.http.get<StudentRegistrationMetadata>(`${this.baseUrl}admin/register/student/meta`);
  }

  registerStudent(form: RegisterStudentForm) {
    return this.http.post<RegisterResponse>(`${this.baseUrl}admin/register/student`, form);
  }

  registerTeacher(form: RegisterTeacherForm) {
    return this.http.post<RegisterResponse>(`${this.baseUrl}admin/register/teacher`, form);
  }
}
