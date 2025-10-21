import { Component, input, output, signal } from '@angular/core';
import { FormGroup, FormControl, ReactiveFormsModule } from '@angular/forms';
import { AddExamMetadata, SubjectMetadata } from '../../../core/models/output/metadata-response';
import { ClassService } from '../../../core/services/class/class.service';
import { ExamService } from '../../../core/services/exam/exam.service';
import { ExamFilterForm } from '../../../core/models/input/filter-form';

@Component({
  selector: 'app-filter',
  imports: [ReactiveFormsModule],
  templateUrl: './filter.component.html',
  styleUrl: './filter.component.css'
})
export class FilterComponent {

  metadata = input.required<AddExamMetadata>();
  subjectsMetadata = signal<SubjectMetadata[]>([]);

  resCount = input<number>(0)
  showFilter = false;

  filterApplied = output<ExamFilterForm>()

  constructor(private examService: ExamService) {}

  filterForm: FormGroup = new FormGroup({
    status: new FormControl(true),
    gradeId:  new FormControl('null'),
    academicYearId:  new FormControl('null'),
    curriculumId:  new FormControl('null'),
    subjectCode:  new FormControl({ value: 'null', disabled: true }, null),
    from:  new FormControl(null),
    to:  new FormControl(null)
  })

  toggleFilter() {
    this.showFilter = !this.showFilter;
  }

  onCurriculumAndGradeChange() {
    const curriculumId = this.filterForm.get('curriculumId')?.value;
    const gradeId = this.filterForm.get('gradeId')?.value;

    if(curriculumId != 'null' && gradeId !='null') {
      this.examService.getSubjectsMetadata(gradeId, curriculumId).subscribe({
        next: (response) => {
          this.subjectsMetadata.set(response);
          this.filterForm.get('subjectCode')?.enable();
        }
      })
    } else if(this.filterForm.get('subjectCode')?.enabled) {
      this.filterForm.get('subjectCode')?.reset(null);
      this.filterForm.get('subjectCode')?.disable();
    }
  }

  applyFilter() {
    const form = this.filterForm.value;
    
    if(this.isFilterSelected(form)) {
      this.filterApplied.emit(form);
    }
  }

  resetFilter() {
    if(this.isFilterSelected(this.filterForm.value)) {
      this.filterForm.reset({gradeId: 'null', academicYearId: 'null', curriculumId: 'null', subjectCode: 'null'})
      this.filterApplied.emit(this.filterForm.value);
    }
  }

  isFilterSelected(form: any) {
    return Object.entries(form).some(([key, value]) => {
      return value !== null && value !== 'null' && value !== '';
    })
  }
}
