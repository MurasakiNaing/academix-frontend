import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { PaginatedComponent } from '../../shared/pagination/paginated-component';
import { ExamListDto } from '../../core/models/output/response-dto';
import { ExamService } from '../../core/services/exam/exam.service';
import { ExamFilterForm } from '../../core/models/input/filter-form';
import { AddExamMetadata, SubjectMetadata } from '../../core/models/output/metadata-response';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { whiteSpaceValidator } from '../../shared/custom-validators';
import { AddExamForm } from '../../core/models/input/register-form';
import { DatePipe } from '@angular/common';
import { FilterComponent } from './filter/filter.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-exams',
  imports: [IconsModule, ReactiveFormsModule, DatePipe, FilterComponent, RouterLink],
  templateUrl: './exams.component.html',
  styleUrl: './exams.component.css'
})
export class ExamsComponent extends PaginatedComponent<ExamListDto> implements OnInit {
  
  metadata = signal<AddExamMetadata>({} as AddExamMetadata);
  subjectsMetadata = signal<SubjectMetadata[]>([]);

  subjectControl = new FormControl({ value: null, disabled: true }, { validators: [Validators.required] });

  addExamForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    curriculumId: new FormControl('null', { validators: [Validators.required] }),
    subjectCode: new FormControl({ value: null, disabled: true }, { validators: [Validators.required] }),
    academicYearId: new FormControl('null', { validators: [Validators.required] }),
    gradeId: new FormControl('null', { validators: [Validators.required] }),
    dateTime: new FormControl('', { validators: [Validators.required] }),
    duration: new FormControl('', { validators: [Validators.required] })
  });


  filter!: ExamFilterForm;

  constructor(private examService: ExamService) {
    super();
  }

  ngOnInit(): void {
    this.loadMetadata();
  }
  
  override fetchData(pageNo: number, pageSize: number): void {
    this.examService.getExams(pageNo, pageSize, this.filter).subscribe({
      next: (response) => {
        this.pageResults.set(response);
        console.log(response);
      },
      error: (error) => {
        console.error('Error fetching exams:', error);
      }
    })
  }

  loadMetadata() {
    this.examService.getMetadata().subscribe({
      next: (response) => {
        this.metadata.set(response);
      },
      error: (err) => {
        console.log(`Error: ${err}`);
      }
    })
  }
  
  onCurriculumAndGradeChange() {
    const curriculumId = this.addExamForm.get('curriculumId')?.value;
    const gradeId = this.addExamForm.get('gradeId')?.value;

    if(curriculumId != 'null' && gradeId != 'null') {
      this.examService.getSubjectsMetadata(gradeId, curriculumId).subscribe({
        next: (response) => {          
          this.subjectsMetadata.set(response);
          this.addExamForm.get('subjectCode')?.enable();
        }
      })
    } else if(this.addExamForm.get('subjectCode')?.enabled) {
      this.addExamForm.get('subjectCode')?.reset(null);
      this.addExamForm.get('subjectCode')?.disable();
    }
  }

  addExam() {
    if(this.addExamForm.valid) {

      // Process Date and Start Time
      const {dateTime, ...rest} = this.addExamForm.value;
      const dateObj = new Date(dateTime);
      const date = dateObj.toISOString().split('T')[0];
      const time = dateObj.toTimeString().substring(0, 5);
      
      const form: AddExamForm = {
        ...rest,
        date: date,
        startTime: time
      }
      console.log(form);      

      this.examService.addExam(form).subscribe({
        next: (response) => {
          console.log(response.message);
          this.addExamForm.reset({subjectCode: 'null', gradeId: 'null', curriculumId: 'null', academicYearId: 'null'});
          this.fetchData(this.pageNo(), this.pageSize())
        },
        error: (err) => {
          console.log(`Error Adding Exam: ${err.message}`);
        }
      });
    }
  }

  handleFilter(form: ExamFilterForm) {
    this.filter = form;
    this.fetchData(this.pageNo(), this.pageSize())
  }

  formatTime(timeStr: string): string {
    const [hourStr, minute] = timeStr.split(':');
    let hour = Number(hourStr);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
  }
}
