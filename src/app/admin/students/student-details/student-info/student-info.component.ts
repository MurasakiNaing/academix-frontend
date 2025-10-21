import { Component, input, OnInit } from '@angular/core';
import { StudentDetailsDto } from '../../../../core/models/output/response-dto';
import { DatePipe, NgClass } from '@angular/common';
import { IconsModule } from '../../../../icons/icons.module';

@Component({
  selector: 'app-student-info',
  imports: [NgClass, IconsModule, DatePipe],
  templateUrl: './student-info.component.html',
  styleUrl: './student-info.component.css'
})
export class StudentInfoComponent {

  studentDetails = input.required<StudentDetailsDto>();


  getClassName() {
    return `${this.studentDetails().currentEnrollment.curriculum} - ${this.studentDetails().currentEnrollment.className}`
  }

}
