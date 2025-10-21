import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { AddClassMetadata, ClassMetadata } from '../../models/output/metadata-response';
import { environment } from '../../../environment/environment';
import { ClassDetailsDto, ClassListDto, PaginationResponse, TeacherClassDetails, UserClassesDto, TeacherClassListDto } from '../../models/output/response-dto';
import { AddClassForm } from '../../models/input/register-form';
import { ResourceAddedResponse, ResourceStatusChangeResponse } from '../../models/output/response';
import { ClassFilterForm } from '../../models/input/filter-form';
import { UpdateClassStatusForm } from '../../models/input/update-form';
import { StudentClassDetailsDto } from '../../models/output/student-response-dto';

@Injectable({
  providedIn: 'root'
})
export class ClassService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getClasses(pageNo: number, pageSize: number, filterForm: ClassFilterForm) {
    if(filterForm) {
      return this.filterClass(pageNo, pageSize, filterForm);
    } else {
      return this.http.get<PaginationResponse<ClassListDto>>(`${this.baseUrl}admin/class?pageNo=${pageNo}&pageSize=${pageSize}`);
    }
  }

  getClassDetails(id: number) {
    return this.http.get<ClassDetailsDto>(`${this.baseUrl}admin/class/${id}`);
  }

  getClassMetadataForStudentEnrollment(academicYearId: number, gradeId: number, curriculumId: number) {
    return this.http.get<ClassMetadata[]>(`${this.baseUrl}admin/register/student/meta/class?yearId=${academicYearId}&gradeId=${gradeId}&curriculumId=${curriculumId}`);
  }

  getMetadataForAddClass() {
    return this.http.get<AddClassMetadata>(`${this.baseUrl}admin/class/meta`);
  }

  addClass(form: AddClassForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/class/add`, form);
  }

  changeStatus(form: UpdateClassStatusForm) { 
    return this.http.post<ResourceStatusChangeResponse>(`${this.baseUrl}admin/class/status`, form);
  }

  getTeacherClassDetails(classId: number, subjectCode: string) {
    return this.http.get<TeacherClassDetails>(`${this.baseUrl}teacher/classes/${classId}/${subjectCode}`)
  }

  loadTeacherClasses(isCurrent?: string, curriculum?: string) {
    let params = new HttpParams();
    
    if(isCurrent) {
      params = params.set('isCurrent', isCurrent)
    }
    if(curriculum) {
      params = params.set('curriculum', curriculum)
    }

    return this.http.get<TeacherClassListDto[]>(`${this.baseUrl}teacher/classes`, { params });
  }

  getStudentClassDetails(subjectCode: string, classId: number) {
    return this.http.get<StudentClassDetailsDto>(`${this.baseUrl}student/classes/${classId}/${subjectCode}`);
  }
  
  private filterClass(pageNo: number, pageSize: number, form: ClassFilterForm) {
    let params = new HttpParams()
      .set('pageNo', pageNo.toString())
      .set('pageSize', pageSize.toString())
      .set('isCurrent', form.isCurrent)

      if (form.academicYearId && form.academicYearId !== 'null') {
        params = params.set('academicYearId', form.academicYearId);
      }
      if (form.gradeId && form.gradeId !== 'null') {
        params = params.set('gradeId', form.gradeId);
      }

      if (form.curriculumId && form.curriculumId !== 'null') {
        params = params.set('curriculumId', form.curriculumId);
      }

    return this.http.get<PaginationResponse<ClassListDto>>(`${this.baseUrl}admin/class`, { params });
  }
}
