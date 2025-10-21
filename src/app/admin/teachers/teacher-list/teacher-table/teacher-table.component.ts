import { Component, input } from '@angular/core';
import { IconsModule } from '../../../../icons/icons.module';
import { RouterLink } from '@angular/router';
import { TeacherListDto } from '../../../../core/models/output/response-dto';

@Component({
  selector: 'app-teacher-table',
  imports: [IconsModule, RouterLink],
  templateUrl: './teacher-table.component.html',
  styleUrl: './teacher-table.component.css'
})
export class TeacherTableComponent {

  teacherList = input.required<TeacherListDto[]>();

}
