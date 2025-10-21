import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { EnrollmentSubjectPreviewDto, PaginationResponse, SubjectListDto, TeacherRegistrationResponseDto } from '../../models/output/response-dto';
import { RegisterSubjectForm } from '../../models/input/register-form';
import { ResourceAddedResponse } from '../../models/output/response';
import { AddSubjectMetadata, SubjectMetadata } from '../../models/output/metadata-response';

@Injectable({
  providedIn: 'root'
})
export class SubjectService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getAllSubjects(pageNo: number, pageSize: number, curriculumId: number) {
    if(curriculumId) {
      return this.http.get<PaginationResponse<SubjectListDto>>(`${this.baseUrl}admin/subjects?pageNo=${pageNo}&pageSize=${pageSize}&curriculumId=${curriculumId}`);
    }
    return this.http.get<PaginationResponse<SubjectListDto>>(`${this.baseUrl}admin/subjects?pageNo=${pageNo}&pageSize=${pageSize}`);
  }

  addSubject(form: RegisterSubjectForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/subjects/add`, form);
  }

  deleteSubject(code: string) {
    return this.http.delete(`${this.baseUrl}admin/subjects/delete/${code}`)
  }

  getSubjectByCurriculumId(id: number) {
    return this.http.get<SubjectMetadata[]>(`${this.baseUrl}admin/register/meta?curriculumId=${id}`);
  }

  getAddSubjectMetadata() {
    return this.http.get<AddSubjectMetadata>(`${this.baseUrl}admin/subjects/meta`);
  }

  getAllSubjectMetadata() {
    return this.http.get<TeacherRegistrationResponseDto>(`${this.baseUrl}admin/register/meta/subjects`);
  }

  getSubjectMetadaForEnrollment(gradeId: number, curriculumId: number) {
    return this.http.get<EnrollmentSubjectPreviewDto>(`${this.baseUrl}admin/enrollment/meta/subjects?gradeId=${gradeId}&curriculumId=${curriculumId}`);
  }
}
