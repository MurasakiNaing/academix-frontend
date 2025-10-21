import { Component, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { PaginatedComponent } from '../../../shared/pagination/paginated-component';
import { TeacherListDto } from '../../../core/models/output/response-dto';
import { TeacherService } from '../../../core/services/teacher/teacher.service';
import { Router, RouterLink } from '@angular/router';
import { PaginationComponent } from '../../../shared/pagination/pagination.component';
import { CurriculumMetadata, SubjectMetadata } from '../../../core/models/output/metadata-response';
import {MatSnackBar} from '@angular/material/snack-bar';
import { TeacherTableComponent } from './teacher-table/teacher-table.component';

@Component({
  selector: 'app-teacher-list',
  imports: [IconsModule, RouterLink, PaginationComponent, TeacherTableComponent],
  templateUrl: './teacher-list.component.html',
  styleUrl: './teacher-list.component.css'
})
export class TeacherListComponent extends PaginatedComponent<TeacherListDto> {
  
  curriculumMeta = signal<CurriculumMetadata[]>([]);
  subjectMeta = signal<SubjectMetadata[]>([]);

  constructor(private teacherService: TeacherService, private router: Router, private snackBar: MatSnackBar) {
    super();
    this.showSnackBar();
  }
  
  override fetchData(pageNo: number, pageSize: number): void {
    this.teacherService.getTeachers(pageNo, pageSize, '').subscribe({
      next: (response) => {
        console.log(response);
        this.pageResults.set(response);
      },
      error: (err) => {
        console.log(`Error fetching teachers: ${err}`);
      }
    }
    )
  }

  showSnackBar() {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { showSnackbar?: boolean; message?: string };
    
    if (state?.showSnackbar && state.message) {
      this.snackBar.open(state.message, 'Close', {
        horizontalPosition: 'right',
        verticalPosition: 'top',
        duration: 3000
      });
    }
  }
}
