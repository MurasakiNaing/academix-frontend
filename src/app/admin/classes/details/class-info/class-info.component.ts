import { Component, effect, input } from '@angular/core';
import { StudentTableComponent } from '../../../students/student-list/student-table/student-table.component';
import { ExamListDto, StudentListDto } from '../../../../core/models/output/response-dto';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-class-info',
  imports: [StudentTableComponent, DatePipe, RouterLink],
  templateUrl: './class-info.component.html',
  styleUrl: './class-info.component.css'
})
export class ClassInfoComponent {

  studentList = input.required<StudentListDto[]>();
  examList = input<ExamListDto[]>();


  constructor() {
  }

  formatTime(timeStr: string): string {
    const [hourStr, minute] = timeStr.split(':');
    let hour = Number(hourStr);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  }
}
