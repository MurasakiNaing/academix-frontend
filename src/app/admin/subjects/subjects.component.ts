import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { SubjectService } from '../../core/services/subject/subject.service';
import { SubjectListDto } from '../../core/models/output/response-dto';
import { PaginationComponent } from '../../shared/pagination/pagination.component';
import { PaginatedComponent } from '../../shared/pagination/paginated-component';
import { FormGroup, FormControl, Validators, ReactiveFormsModule } from '@angular/forms';
import { RegisterSubjectForm } from '../../core/models/input/register-form';
import { whiteSpaceValidator } from '../../shared/custom-validators';
import { AddSubjectMetadata } from '../../core/models/output/metadata-response';

@Component({
  selector: 'app-subjects',
  imports: [IconsModule, PaginationComponent, ReactiveFormsModule],
  templateUrl: './subjects.component.html',
  styleUrl: './subjects.component.css'
})
export class SubjectsComponent extends PaginatedComponent<SubjectListDto> implements OnInit {
  
  subjectMetadata = signal<AddSubjectMetadata>({} as AddSubjectMetadata);
  private selectedCurriculumId: number = 0;

  subjectForm: FormGroup = new FormGroup({
    code: new FormControl('', { validators: [Validators.required] }),
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    curriculumId: new FormControl('', { validators: [Validators.required] }),
    gradeId: new FormControl('', { validators: [Validators.required] })
  })

  constructor(private subjectService: SubjectService) {
    super();
  }

  ngOnInit(): void {
    this.subjectService.getAddSubjectMetadata().subscribe({
      next: (response) => {
        this.subjectMetadata.set(response);
      },
      error: (err) => {
        console.log(`Error fetching metadata: ${err}`);
        
      }
    })
  }

  override fetchData(pageNo: number, pageSize: number): void {
    this.subjectService.getAllSubjects(pageNo, pageSize, this.selectedCurriculumId).subscribe({
      next: (response) => {
        this.pageResults.set(response);
      },
      error: (error) => {
        console.error('Error fetching subjects:', error);
      }
    })
  }

  addSubject() {
    if(this.subjectForm.valid) {
      console.log(this.subjectForm.value);
      let form: RegisterSubjectForm = this.subjectForm.value;
      this.subjectService.addSubject(form).subscribe({
        next: (response) => {
          console.log(response);
          this.subjectForm.reset({curriculumId: '', gradeId: ''});
          this.fetchData(this.pageNo(), this.pageSize());
        },
        error: (error) => {
          console.error('Error adding subject:', error.message);
        }
      })
    }    
  }

  filterSubject(event: Event) {
    const target = event.target as HTMLSelectElement;
    const value = Number(target.value);
    if(value) {
      this.selectedCurriculumId = value;
      this.fetchData(this.pageNo(), this.pageSize());
    }
    
  }

  deleteSubject(code: string) {
    this.subjectService.deleteSubject(code).subscribe({
      next: (response) => {
        console.log(response);
        this.fetchData(this.pageNo(), this.pageSize());
      },
      error: (error) => console.error('Error deleting subject:', error.message)
    });
  }

}
