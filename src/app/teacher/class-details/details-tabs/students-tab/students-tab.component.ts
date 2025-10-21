import { Component, input } from '@angular/core';
import { TeacherClassDetailsStudentDto } from '../../../../core/models/output/response-dto';
import { StudentListComponent } from './student-list/student-list.component';

@Component({
  selector: 'app-students-tab',
  imports: [StudentListComponent],
  templateUrl: './students-tab.component.html',
  styleUrl: './students-tab.component.css'
})
export class StudentsTabComponent {
  students = input.required<TeacherClassDetailsStudentDto[]>();
}
