import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { AddAcademicYearForm } from '../../models/input/register-form';
import { AcademicYearListDto } from '../../models/output/response-dto';
import { ResourceAddedResponse } from '../../models/output/response';

@Injectable({
  providedIn: 'root'
})
export class AcademicYearService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getAcademicYears() {
    return this.http.get<AcademicYearListDto[]>(`${this.baseUrl}admin/academic-year`);
  }

  addAcademicYear(form: AddAcademicYearForm) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/academic-year/add`, form);
  }

}
