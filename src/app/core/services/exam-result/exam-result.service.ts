import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { AddExamResultForm } from '../../models/input/register-form';
import { ResourceAddedResponse } from '../../models/output/response';
import { GradeTableDto } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class ExamResultService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  saveExamResults(form: AddExamResultForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}teacher/exams/results`, form);
  }

  getGradeTableData(classId: number, subjectCode: string) {
    return this.http.get<GradeTableDto>(`${this.baseUrl}teacher/exams/results/${classId}/${subjectCode}`);
  }
}
