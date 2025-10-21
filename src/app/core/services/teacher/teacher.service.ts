import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { PaginationResponse, DashboardDto, TeacherListDto } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class TeacherService {
  
  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getDashboardData() {
    return this.http.get<DashboardDto>(`${this.baseUrl}teacher`);
  }

  getTeachers(pageNo: number, pageSize: number, subjectCode: string) {
    if(subjectCode !== '') {
      return this.http.get<PaginationResponse<TeacherListDto>>(`${this.baseUrl}admin/teachers?pageNo=${pageNo}&pageSize=${pageSize}&subjectCode=${subjectCode}`);
    }
    return this.http.get<PaginationResponse<TeacherListDto>>(`${this.baseUrl}admin/teachers?pageNo=${pageNo}&pageSize=${pageSize}`);
  }

}
