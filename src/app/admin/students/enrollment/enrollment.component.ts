import { Component, OnInit, signal } from '@angular/core';
import { SubjectMetadata } from '../../../core/models/output/metadata-response';
import { CurriculumDto, EnrollmentMetadata } from '../../../core/models/output/response-dto';
import { RegisterService } from '../../../core/services/register/register.service';
import { CurriculumService } from '../../../core/services/curriculum/curriculum.service';
import { SubjectService } from '../../../core/services/subject/subject.service';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ClassService } from '../../../core/services/class/class.service';

@Component({
  selector: 'app-enrollment',
  imports: [ReactiveFormsModule],
  templateUrl: './enrollment.component.html',
  styleUrl: './enrollment.component.css'
})
export class EnrollmentComponent implements OnInit {

  selectedGrade!: number;
  selectedCurriculum!: number;
  selectedAcademicYear!: number;

  enrollmentMeta = signal<EnrollmentMetadata | undefined>(undefined);
  curriculums = signal<CurriculumDto[]>([])

  subjectMetadataCache: { [key: number]: SubjectMetadata[] } = {};

  enrollmentForm: FormGroup = new FormGroup({
    email: new FormControl('', { validators: [Validators.required, Validators.email] }),
    grade: new FormControl('', { validators: [Validators.required] }),
    academicYear: new FormControl('', { validators: [Validators.required] }),
    curriculum: new FormControl({ value: '', disabled: true }, { validators: [Validators.required] }),
    classId: new FormControl({ value: '', disabled: true }, { validators: [Validators.required] }),
  })

  constructor(private registerService: RegisterService, private curriculumService: CurriculumService, private subjectService: SubjectService, private classService: ClassService) {}

  ngOnInit(): void {
    this.loadGradeAndAcademicYear();
    this.loadCurriculums();
  }

  onAcademicYearSelected(event: any) {
    const yearId = event.target.value;
    if(yearId) {
      this.selectedAcademicYear = Number(yearId);
    }
  }

  onGradeSelected(event: any) {
    const gradeId = event.target.value;
    if(gradeId) {
      this.selectedGrade = Number(gradeId);
      this.enrollmentForm.get('curriculum')?.enable();
    }
  }

  onCurriculumSelected(event: any) {
    const curriculumId = event.target.value;
    if (!curriculumId) {
      this.enrollmentMeta()!.subjects.subjects = [];
      return;
    } else {
      this.selectedCurriculum = Number(curriculumId);
    }

    if (this.subjectMetadataCache[curriculumId]) {
      this.enrollmentMeta()!.subjects.subjects = this.subjectMetadataCache[curriculumId];
    } else {
      this.subjectService.getSubjectMetadaForEnrollment(this.selectedGrade, curriculumId).subscribe({
        next: (res) => {
          this.enrollmentMeta()!.subjects = res;
          this.subjectMetadataCache[curriculumId] = res.subjects;
        },
        error: (err) => console.log(`Error fetching subjects: ${err.message}`)   
      });
    }
  }

  onAcademicYearAndGradeAndCurriculumChange() {
    if(this.selectedAcademicYear && this.selectedCurriculum && this.selectedGrade) {
      this.classService.getClassMetadataForStudentEnrollment(this.selectedAcademicYear, this.selectedGrade, this.selectedCurriculum).subscribe({
        next: (res) => {
          this.enrollmentMeta()!.classes = res;
          console.log(res);
          this.enrollmentForm.get('classId')?.enable();
        },
        error: (err) => console.log(`Error fetching classes: ${err.message}`)
      })
    }
  }

  enrollStudent() {
    if(this.enrollmentForm.valid) {
      const form = this.enrollmentForm.value
      console.log(form);
    }
  }

  private loadGradeAndAcademicYear() {
    this.registerService.getStudentMetadata().subscribe({
      next: (res) => {
        this.enrollmentMeta.update(prev => ({
          grades: res.grades,
          academicYears: res.academicYears,
          classes: prev?.classes!,
          subjects: prev?.subjects!
        }))
      },
      error: (res) => console.log(`Error loading metadata: ${res.message}`)
    })
  }

  private loadCurriculums() {
    this.curriculumService.getCurriculum().subscribe({
      next: (res) => {
        this.curriculums.set(res);        
      },
      error: (res) => console.log(`Error fetching curriculums: ${res.message}`)
      
    })
  }

}
