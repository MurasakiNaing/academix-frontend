import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { SubmissionDetailsDto } from '../../models/output/student-response-dto';
import { ResourceAddedResponse } from '../../models/output/response';
import { GradeAssignmentForm } from '../../models/input/register-form';

@Injectable({
  providedIn: 'root'
})
export class SubmissionService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getSubmissionDetails(assignmentId: number, enrollmentId: number) {
    return this.http.get<SubmissionDetailsDto>(`${this.baseUrl}student/assignment/${assignmentId}/submission/${enrollmentId}`);
  }

  saveAssignmentGrade(form: GradeAssignmentForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}teacher/assignment/submission`, form);
  }


}
