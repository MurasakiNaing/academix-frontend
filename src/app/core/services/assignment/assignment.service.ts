import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { ResourceAddedResponse } from '../../models/output/response';
import { AssignmentSubmissionAttachmentsDto } from '../../models/output/student-response-dto';
import { StudentAssignmentSubmissionDto } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class AssignmentService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  saveAssignment(form: FormData) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}teacher/assignment`, form)
  }

  submitAssignment(form: FormData) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}student/assignment/submission`, form);
  }

  getSubmittedAttachments(assignmentId: number, enrollmentId: number, role: string) {
    return this.http.get<AssignmentSubmissionAttachmentsDto>(`${this.baseUrl}${role}/assignment/${assignmentId}/submitted/${enrollmentId}`);
  }

  getStudentsSubmissions(materialId: number, classId: number) {
    return this.http.get<StudentAssignmentSubmissionDto[]>(`${this.baseUrl}teacher/assignment/submission/${materialId}/${classId}`);
  }

}
