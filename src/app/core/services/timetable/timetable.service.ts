import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { TimetableDto } from '../../models/output/response-dto';
import { AddPeriodForm, CreateTimetableForm, UpdateTimetableForm } from '../../models/input/register-form';
import { SubjectMetadata, TeacherMetadata } from '../../models/output/metadata-response';
import { ResourceAddedResponse } from '../../models/output/response';

@Injectable({
  providedIn: 'root'
})
export class TimetableService {

  baseUrl = environment.baseUrl;
  
  constructor(private http: HttpClient) { }

  getTimetable(id: number) {
    return this.http.get<TimetableDto>(`${this.baseUrl}admin/timetable?id=${id}`)
  }

  createTimetable(form: CreateTimetableForm) {
    return this.http.post<CreateTimetableForm>(`${this.baseUrl}admin/timetable/create`, form);
  }

  updateTimetable(form: UpdateTimetableForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/timetable/update`, form)
  }

  getSubjectsMeta(classId: number) {
    return this.http.get<SubjectMetadata[]>(`${this.baseUrl}admin/timetable/meta/subjects?classId=${classId}`)
  }

  getTeachersMeta(subjectCode: string) {
    return this.http.get<TeacherMetadata[]>(`${this.baseUrl}admin/timetable/meta/teachers?subjectCode=${subjectCode}`)
  }

  getTeacherTimetable(teacherId: number) {
    return this.http.get<TimetableDto>(`${this.baseUrl}teacher/timetable/${teacherId}`);
  }

  getStudentTimetable() {
    return this.http.get<TimetableDto>(`${this.baseUrl}student/timetable`)
  }

}
