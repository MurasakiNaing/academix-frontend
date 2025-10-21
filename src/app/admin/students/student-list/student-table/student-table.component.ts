import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { StudentListDto } from '../../../../core/models/output/response-dto';

@Component({
  selector: 'app-student-table',
  imports: [RouterLink],
  templateUrl: './student-table.component.html',
  styleUrl: './student-table.component.css'
})
export class StudentTableComponent {

  studentList = input.required<StudentListDto[]>();
  baseUrl = input<string>();

}
