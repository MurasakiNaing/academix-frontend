import { Component, OnInit } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { StudentService } from '../../../core/services/student/student.service';
import { StudentListDto } from '../../../core/models/output/response-dto';
import { Router, RouterLink } from '@angular/router';
import { PaginationComponent } from '../../../shared/pagination/pagination.component';
import { StudentTableComponent } from './student-table/student-table.component';
import { PaginatedComponent } from '../../../shared/pagination/paginated-component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-student-list',
  imports: [IconsModule, RouterLink, PaginationComponent, StudentTableComponent],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent extends PaginatedComponent<StudentListDto>  {

  constructor(private studentService: StudentService, private router: Router, private snackBar: MatSnackBar) { 
    super();
    this.showSnackBar();
  }

  override fetchData(pageNo: number, pageSize: number): void {
    this.studentService.getStudents(pageNo, pageSize).subscribe({
      next: (res) => {
        this.pageResults.set(res);
        console.log(res);
      },
      error: (err) => {
        console.error(err);
      }
    });
  }

  // ngOnInit() {
  //   this.showSnackBar();
  // }

  showSnackBar() {
    const nav = this.router.getCurrentNavigation();
    const state = nav?.extras.state as { showSnackbar?: boolean; message?: string };
    console.log(state);
    
    if (state?.showSnackbar && state.message) {
      this.snackBar.open(state.message, 'Close', {
        horizontalPosition: 'right',
        verticalPosition: 'top',
        duration: 3000
      });
    }
  }

}
