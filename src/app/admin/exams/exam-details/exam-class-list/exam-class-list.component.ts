import { Component, input } from '@angular/core';
import { ExamClassesDto } from '../../../../core/models/output/response-dto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exam-class-list',
  imports: [],
  templateUrl: './exam-class-list.component.html',
  styleUrl: './exam-class-list.component.css'
})
export class ExamClassListComponent {

  classList = input.required<ExamClassesDto[]>();

}
