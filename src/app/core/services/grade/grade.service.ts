import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { GradeListDto } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class GradeService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getAllGrades() {
    return this.http.get<GradeListDto[]>(`${this.baseUrl}admin/grade`);
  }

  addGrade(gradeName: String) {
    return this.http.post<string>(`${this.baseUrl}admin/grade/add`, { name: gradeName });
  }

}
