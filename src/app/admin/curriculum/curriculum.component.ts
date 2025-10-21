import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { whiteSpaceValidator } from '../../shared/custom-validators';
import { CurriculumService } from '../../core/services/curriculum/curriculum.service';
import { CurriculumDto } from '../../core/models/output/response-dto';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-curriculum',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './curriculum.component.html',
  styleUrl: './curriculum.component.css'
})
export class CurriculumComponent implements OnInit {

  curriculums = signal<CurriculumDto[]>([]);

  constructor(private curriculumService: CurriculumService) {}
  
  ngOnInit(): void {
    this.loadCurriculum();
  }

  addSubjectForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] })
  })

  loadCurriculum() {
    this.curriculumService.getCurriculum().subscribe({
      next: (response) => {
        console.log(response);
        this.curriculums.set(response);
      }
    })
  }

  addCurriculum() {
    if(this.addSubjectForm.valid) {
      let form = this.addSubjectForm.value;
      this.curriculumService.addCurriculum(form.name).subscribe({
        next: (response) => {
          console.log(response.message);
          this.addSubjectForm.reset();
          this.loadCurriculum();
        }
      })
    }
  }

  deleteCurriculum(id: number) {
    this.curriculumService.deleteCurriculum(id).subscribe({
      next: (response) => {
        console.log(response.message);
        this.loadCurriculum();
      },
      error: (error: HttpErrorResponse) => {
        console.error('Error deleting curriculum:', error.error.message);
      }
    })
  }

}
