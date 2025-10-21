import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { MaterialDetailsDto, ResourcePreviewDto, TopicGroupDto } from '../../models/output/response-dto';
import { ResourceAddedResponse, ResourceRemovedResponse } from '../../models/output/response';

@Injectable({
  providedIn: 'root'
})
export class ResourceService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  saveResource(form: FormData) {
    return this.http.post<ResourceAddedResponse>(`${this.baseUrl}teacher/resources`, form)
  }

  getMaterials(classId: number, subjectCode: string, topicId?: number) {
    let params: any = {};
    if(topicId) {
      params.topicId = topicId;
    }
    return this.http.get<TopicGroupDto[]>(`${this.baseUrl}materials/${classId}/${subjectCode}`, { params })
  }

  deleteMaterial(materialId: number, type: string) {
    return this.http.delete<ResourceRemovedResponse>(`${this.baseUrl}teacher/materials/delete/${type}/${materialId}`);
  }

  getMaterialDetails(type: string, materialId: number) {
    return this.http.get<MaterialDetailsDto>(`${this.baseUrl}materials/${type}/${materialId}/details`);
  }

  getFile(fileName: string) {
    return this.http.get(`${this.baseUrl}materials/file?fileUrl=${fileName}`, { responseType: 'blob'});
  }

}
