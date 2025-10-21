import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { SubjectMetadata } from '../../models/output/metadata-response';
import { environment } from '../../../environment/environment';
import { CurriculumDto } from '../../models/output/response-dto';
import { ResourceAddedResponse, ResourceRemovedResponse } from '../../models/output/response';

@Injectable({
  providedIn: 'root'
})
export class CurriculumService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  getCurriculum() {
    return this.http.get<CurriculumDto[]>(`${this.baseUrl}admin/curriculum`);
  }

  addCurriculum(name: string) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}admin/curriculum/add`, { name: name });
  }

  deleteCurriculum(id: number) {
    return this.http.delete<ResourceRemovedResponse>(`${this.baseUrl}admin/curriculum/delete/${id}`);
  }

}
