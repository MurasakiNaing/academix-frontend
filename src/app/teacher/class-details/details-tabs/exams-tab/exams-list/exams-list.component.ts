import { Component, input } from '@angular/core';
import { ExamListDto } from '../../../../../core/models/output/response-dto';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-exams-list',
  imports: [RouterLink, DatePipe],
  templateUrl: './exams-list.component.html',
  styleUrl: './exams-list.component.css'
})
export class ExamsListComponent {

  classId = input.required<number>();
  subjectCode = input.required<string>();
  exams = input.required<ExamListDto[]>();

}
