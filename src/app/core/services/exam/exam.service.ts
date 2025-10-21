import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { AddExamMetadata, SubjectMetadata } from '../../models/output/metadata-response';
import { AddExamForm } from '../../models/input/register-form';
import { ResourceAddedResponse } from '../../models/output/response';
import { ExamFilterForm } from '../../models/input/filter-form';
import { AdminExamDetailsDto, ExamListDto, PaginationResponse, TeacherExamDetails } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class ExamService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getMetadata() {
    return this.http.get<AddExamMetadata>(`${this.baseUrl}admin/exam/meta`);
  }

  getSubjectsMetadata(gradeId: number, curriculumId: number) {
    return this.http.get<SubjectMetadata[]>(`${this.baseUrl}admin/exam/meta/subject?gradeId=${gradeId}&curriculumId=${curriculumId}`);
  }

  addExam(form: AddExamForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/exam/add`, form);
  }

  getExams(pageNo: number, pageSize: number, filterForm: ExamFilterForm) {
    if(filterForm) {
      return this.filterExams(pageNo, pageSize, filterForm);
    } else {
      return this.http.get<PaginationResponse<ExamListDto>>(`${this.baseUrl}admin/exam?pageNo=${pageNo}&pageSize=${pageSize}`);
    }
  }

  getExamsByClassAndSubject(classId: number, subjectCode: string) {
    return this.http.get<ExamListDto[]>(`${this.baseUrl}teacher/exams/${classId}/${subjectCode}`);
  }

  getExamDetails(id: number) {
    return this.http.get<AdminExamDetailsDto>(`${this.baseUrl}admin/exam/${id}`);
  }

  getTeacherExamDetails(classId: number, subjectCode: string, examId: number) {
    return this.http.get<TeacherExamDetails>(`${this.baseUrl}teacher/exams/${examId}/${subjectCode}/${classId}`)
  }

  private filterExams(pageNo: number, pageSize: number, filterForm: ExamFilterForm) { 

    let params = new HttpParams()
      .set('pageNo', pageNo.toString())
      .set('pageSize', pageSize.toString())
      .set('status', filterForm.status)

    if(filterForm.gradeId && filterForm.gradeId !== 'null') {
      params = params.set('gradeId', filterForm.gradeId);
    }

    if(filterForm.academicYearId && filterForm.academicYearId !== 'null') {
      params = params.set('academicYearId', filterForm.academicYearId);
    }

    if(filterForm.curriculumId && filterForm.curriculumId !== 'null') {
      params = params.set('curriculumId', filterForm.curriculumId);
    }

    if(filterForm.subjectCode && filterForm.subjectCode !== 'null') {
      params = params.set('subjectCode', filterForm.subjectCode);
    }

    if(filterForm.from && filterForm.from !== 'null') {
      params = params.set('from', filterForm.from);
    }

    if(filterForm.to && filterForm.to !== 'null') {
      params = params.set('to', filterForm.to);
    }

    console.log(params);
    
    return this.http.get<PaginationResponse<ExamListDto>>(`${this.baseUrl}admin/exam`, { params });
  }

}
