import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { DashboardDto, PaginationResponse, StudentDetailsDto, StudentListDto, TeacherClassDetailsStudentDto } from '../../models/output/response-dto';
import { environment } from '../../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getStudents(pageNo: number, pageSize: number) {
    return this.http.get<PaginationResponse<StudentListDto>>(`${this.baseUrl}admin/students?pageNo=${pageNo}&pageSize=${pageSize}`);
  }

  getStudentById(id: number) {
    return this.http.get<StudentDetailsDto>(`${this.baseUrl}admin/students/${id}`);
  }

  getStudentsByClassAndSubject(id: number, subjectCode: string) {
    return this.http.get<TeacherClassDetailsStudentDto[]>(`${this.baseUrl}teacher/classes/${id}/${subjectCode}/students`, {withCredentials: true});
  }

  getStudentDashboard() {
    return this.http.get<DashboardDto>(`${this.baseUrl}student`);
  }

}
