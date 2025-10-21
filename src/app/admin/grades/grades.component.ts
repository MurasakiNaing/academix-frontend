import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { ModalComponent } from './modal/modal.component';
import { GradeListDto } from '../../core/models/output/response-dto';
import { GradeService } from '../../core/services/grade/grade.service';

@Component({
  selector: 'app-grades',
  imports: [IconsModule, ModalComponent],
  templateUrl: './grades.component.html',
  styleUrl: './grades.component.css'
})
export class GradesComponent implements OnInit {
  
  grades = signal<GradeListDto[]>([]);

  constructor(private gradeService: GradeService) {}

  ngOnInit(): void {
    this.loadGrades();
  }

  loadGrades() {
    this.gradeService.getAllGrades().subscribe({
      next: (response) => {
        this.grades.set(response);
        console.log(response);
      },
      error: (error) => {
        console.error('Error fetching grades:', error);
      }
    })
  }

  handleGradeRegistered() {
    this.loadGrades();
  }

}
