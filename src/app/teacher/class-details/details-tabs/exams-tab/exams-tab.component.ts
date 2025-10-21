import { Component, input, OnInit, signal } from '@angular/core';
import { ExamListDto } from '../../../../core/models/output/response-dto';
import { ExamService } from '../../../../core/services/exam/exam.service';
import { ExamsListComponent } from './exams-list/exams-list.component';

@Component({
  selector: 'app-exams-tab',
  imports: [ExamsListComponent],
  templateUrl: './exams-tab.component.html',
  styleUrl: './exams-tab.component.css'
})
export class ExamsTabComponent implements OnInit{
  
  // Inputs
  classId = input.required<number>();
  subjectCode = input.required<string>();

  exams = signal<ExamListDto[]>([]);

  constructor(private examService: ExamService) {}
  
  ngOnInit(): void {
    this.examService.getExamsByClassAndSubject(this.classId(), this.subjectCode()).subscribe({
      next: (res) => {
        console.log(res);
        this.exams.set(res);
      },
      error: (res) => {
        console.log(`Error fetching exams: ${res.err.message}`);
        
      }
    })
  }

}
