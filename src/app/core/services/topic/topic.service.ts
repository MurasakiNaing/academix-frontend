import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environment/environment';
import { CreateTopicForm } from '../../models/input/register-form';
import { TopicDto } from '../../models/output/response-dto';

@Injectable({
  providedIn: 'root'
})
export class TopicService {

  baseUrl = environment.baseUrl;

  constructor(private http: HttpClient) { }

  addTopic(form: CreateTopicForm) {
    return this.http.post(`${this.baseUrl}teacher/topics/add`, form)
  }

  getTopics(role: string, classId: number, subjectCode: string) {
    console.log(classId, subjectCode);
    
    return this.http.get<TopicDto[]>(`${this.baseUrl}${role}/topics/${classId}/${subjectCode}`)
  }
}
