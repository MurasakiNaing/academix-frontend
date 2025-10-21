import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { whiteSpaceValidator } from '../../shared/custom-validators';
import { AcademicYearService } from '../../core/services/academic-year/academic-year.service';
import { AcademicYearListDto } from '../../core/models/output/response-dto';

@Component({
  selector: 'app-academic-year',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './academic-year.component.html',
  styleUrl: './academic-year.component.css'
})
export class AcademicYearComponent implements OnInit {

  academicYears = signal<AcademicYearListDto[]>([]);

  constructor(private academicYearService: AcademicYearService) { }

  academicYearForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    intakeMonth: new FormControl('', { validators: [Validators.required] }),
    durationInMonths: new FormControl('', { validators: [Validators.required, Validators.min(12), Validators.max(18)] })
  });

  ngOnInit(): void {
    this.loadAcademicYears();
  }

  loadAcademicYears() {
    this.academicYearService.getAcademicYears().subscribe({
      next: (response) => {
        this.academicYears.set(response);
      },
      error: (error) => {
        console.error('Error fetching academic years:', error);
      }
    });
  }

  addAcademicYear() {    
    if(this.academicYearForm.valid) {
      let form = this.academicYearForm.value;
      this.academicYearService.addAcademicYear(form).subscribe({
        next: (response) => {
          console.log(response.message);
          this.loadAcademicYears();
          this.academicYearForm.reset({
            intakeMonth: '',
            durationInMonths: ''
          });
        },
        error: (error) => {
          console.error('Error adding academic year:', error);
        }
      })
    }
  }
}
