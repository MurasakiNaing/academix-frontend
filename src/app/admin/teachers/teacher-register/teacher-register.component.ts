import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { minSelectedCheckboxes, whiteSpaceValidator } from '../../../shared/custom-validators';
import { CurriculumDto, TeacherRegistrationResponseDto } from '../../../core/models/output/response-dto';
import { SubjectService } from '../../../core/services/subject/subject.service';
import { RegisterTeacherForm } from '../../../core/models/input/register-form';
import { RegisterService } from '../../../core/services/register/register.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-teacher-register',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './teacher-register.component.html',
  styleUrl: './teacher-register.component.css'
})
export class TeacherRegisterComponent implements OnInit {

  constructor(private subjectService: SubjectService, private registerService: RegisterService, private router: Router) {}

  curriculumMeta = signal<CurriculumDto[]>([]);
  subjectMeta = signal<TeacherRegistrationResponseDto>({});
  objectKeys = Object.keys;

  registerForm: FormGroup = new FormGroup({
    name: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    dob: new FormControl('', { validators: [Validators.required] }),
    email:  new FormControl('', { validators: [Validators.required, Validators.email] }),
    phone:  new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    subjectCodes: new FormArray([], { validators: [minSelectedCheckboxes(1), Validators.required] })
  })

  ngOnInit(): void {
    this.loadMetadata();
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

  submit() {
    if(this.registerForm.valid) {
      const form: RegisterTeacherForm = this.registerForm.value;
      console.log(form);
      this.registerService.registerTeacher(form).subscribe({
        next: (response) => {
          console.log(response.message);
          this.router.navigate(['/admin/teachers'], {
            state: { showSnackbar: true, message: response.message }
          });

        },
        error: (err) => {
          console.log(`Error registering teacher: ${err}`);
        }
      })
    }
  }

  private loadMetadata() {
    this.subjectService.getAllSubjectMetadata().subscribe({
      next: (response) => {
        this.subjectMeta.set(response);
        console.log(response);
      },
      error: (err) => {
        console.log(`Error fetching Subject metadata: ${err}`);
      }
    })
  }

}
