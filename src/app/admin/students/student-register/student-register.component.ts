import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { RegisterService } from '../../../core/services/register/register.service';
import { Router } from '@angular/router';
import { ClassMetadata, StudentRegistrationMetadata, SubjectMetadata } from '../../../core/models/output/metadata-response';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClassService } from '../../../core/services/class/class.service';
import { RegisterStudentForm } from '../../../core/models/input/register-form';
import { SubjectService } from '../../../core/services/subject/subject.service';
import { minSelectedCheckboxes } from '../../../shared/custom-validators';

@Component({
  selector: 'app-student-register',
  standalone: true,
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './student-register.component.html',
  styleUrl: './student-register.component.css'
})
export class StudentRegisterComponent implements OnInit {

  constructor(private registerService: RegisterService, private classService: ClassService, private subjectService: SubjectService, private router: Router) {}

  // Metadata
  metadata = signal<StudentRegistrationMetadata | null>(null);
  classMetadata = signal<ClassMetadata[]>([]);
  selectedCurriculum: number | null = null;
  selectedAcademicYear: number | null = null;
  selectedGrade: number | null = null;
  subjectMetadataCache: { [key: number]: SubjectMetadata[] } = {};

  // Indicator
  isSubmitted = false;

  // Form Group
  registerForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required] }),
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    dob: new FormControl('', { validators: [Validators.required] }),
    phone: new FormControl('', { validators: [Validators.required] }),
    address: new FormControl('', { validators: [Validators.required] }),
    curriculumId: new FormControl('', { validators: [Validators.required] }),
    academicYearId: new FormControl('', { validators: [Validators.required] }),
    gradeId: new FormControl('', { validators: [Validators.required] }),
    classId: new FormControl({ value: null, disabled: true }, { validators: [Validators.required] }),
    subjectCodes: new FormArray([], { validators: [minSelectedCheckboxes(3), Validators.required] }),
  });

  ngOnInit() {
    this.registerService.getStudentMetadata().subscribe({
      next: (res) => {
        this.metadata.set(res);
      },
      error: (err) => {
        console.error(err);
        alert('Error fetching metadata');
      }
    });
  }

  onAcademicYearAndGradeAndCurriculumChange() {
    this.selectedCurriculum = this.registerForm.get('curriculumId')?.value;
    this.selectedAcademicYear = this.registerForm.get('academicYearId')?.value;
    this.selectedGrade = this.registerForm.get('gradeId')?.value;
    
    if (this.selectedAcademicYear && this.selectedGrade && this.selectedCurriculum) {
      
      this.classService.getClassMetadataForStudentEnrollment(this.selectedAcademicYear, this.selectedGrade, this.selectedCurriculum).subscribe({
        next: (res) => {
          this.classMetadata.set(res);
        },
        error: (err) => {
          console.error(err);
        }
      });

      this.registerForm.get('classId')?.enable();
    }
  }

  onCheckboxChange(event: any) {
    const subjects: FormArray = this.registerForm.get('subjectCodes') as FormArray;
    if (event.target.checked) {
      subjects.push(new FormControl(event.target.value));
    } else {
      const index = subjects.controls.findIndex(x => x.value === event.target.value);
      if (index !== 1) subjects.removeAt(index);
    }
  }

  onCurriculumSelected(event: any) {
    const curriculumId = event.target.value;
    if (!curriculumId) {
      this.metadata()!.subjects = [];
      return;
    }

    if (this.subjectMetadataCache[curriculumId]) {
      this.metadata()!.subjects = this.subjectMetadataCache[curriculumId];
    } else {
      this.subjectService.getSubjectByCurriculumId(curriculumId).subscribe({
        next: (res) => {
          this.metadata()!.subjects = res;
          this.subjectMetadataCache[curriculumId] = res;
        },
        error: (err) => this.handleError('Error fetching subjects', err)
      });
    }
  }

  clearAll() {
    this.registerForm.get('classId')?.disable();
    this.registerForm.reset();
  }

  submit() {
    this.isSubmitted = true;
    if (this.registerForm.valid) {
      const form: RegisterStudentForm = this.registerForm.value;
      this.registerService.registerStudent(form).subscribe({
        next: (res) => {
          console.log(res);
          this.router.navigate(['/admin/students'], {
            state: { showSnackbar: true, message: res.message }
          });
        },
        error: (err) => this.handleError('Error registering student', err)
      });
    } else {
      this.registerForm.markAllAsTouched();
    }
  }

  private handleError(message: string, error: any): void {
    console.error(message + error);
  }

}