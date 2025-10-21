import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { ClassListDto } from '../../../core/models/output/response-dto';
import { PaginatedComponent } from '../../../shared/pagination/paginated-component';
import { ClassService } from '../../../core/services/class/class.service';
import { RouterLink } from '@angular/router';
import { AddClassMetadata } from '../../../core/models/output/metadata-response';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { whiteSpaceValidator } from '../../../shared/custom-validators';
import { ClassFilterForm } from '../../../core/models/input/filter-form';

@Component({
  selector: 'app-class-list',
  imports: [IconsModule, RouterLink, ReactiveFormsModule],
  templateUrl: './class-list.component.html',
  styleUrl: './class-list.component.css'
})
export class ClassListComponent extends PaginatedComponent<ClassListDto> implements OnInit {
  
  metadata = signal<AddClassMetadata>({} as AddClassMetadata);

  addClassForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    gradeId: new FormControl('', { validators: [Validators.required] }),
    curriculumId: new FormControl('', { validators: [Validators.required] }),
    academicYearId: new FormControl('', { validators: [Validators.required] })
  })

  filterForm: FormGroup = new FormGroup({
    academicYearId: new FormControl(null),
    gradeId: new FormControl(null),
    curriculumId: new FormControl(null),
    isCurrent: new FormControl('true')
  })

  filter!: ClassFilterForm;

  constructor(private classService: ClassService) {
    super();
  }

  ngOnInit(): void {
    this.loadMetadata();
  }

  override fetchData(pageNo: number, pageSize: number): void {
    this.classService.getClasses(pageNo, pageSize, this.filter).subscribe({
      next: (response) => {
        this.pageResults.set(response);
        console.log(response); 
      },
      error: (error) => {
        console.error('Error fetching classes:', error);
      }
    })
  }

  loadMetadata() {
    this.classService.getMetadataForAddClass().subscribe({
      next: (response) => {
        this.metadata.set(response);
        console.log(response);
      },
      error: (error) => {
        console.error('Error fetching metadata:', error);
      }
    })
  }

  addClass() {
    if(this.addClassForm.valid) {
      let form = this.addClassForm.value;
      this.classService.addClass(form).subscribe({
        next: (response) => {
          console.log(response.message);
          this.fetchData(this.pageNo(), this.pageSize());
          this.addClassForm.reset(
            {gradeId: '', curriculumId: '', academicYearId: ''}
          );
        },
        error: (error) => {
          console.log(error);
        }
      })
    }
  }

  filterClass() {
    this.filter = this.filterForm.value
    console.log(this.filter);
    this.fetchData(this.pageNo(), this.pageSize());
  }
}
