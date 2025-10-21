import { AfterViewInit, Component, effect, input, output, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import Modal from 'flowbite/lib/esm/components/modal';
import { DatePipe } from '@angular/common';
import { StudentAssignmentSubmissionDto } from '../../../core/models/output/response-dto';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AssignmentService } from '../../../core/services/assignment/assignment.service';
import { AssignmentSubmissionAttachmentsDto } from '../../../core/models/output/student-response-dto';
import { ResourceService } from '../../../core/services/resource/resource.service';
import { MaterialDetailsFilePreview } from '../../../core/models/output/dto';
import { extractFileName, getFileIcon } from '../../../shared/utils';
import { SubmissionService } from '../../../core/services/submission/submission.service';

@Component({
  selector: 'app-grade-modal',
  imports: [IconsModule, DatePipe, ReactiveFormsModule],
  templateUrl: './grade-modal.component.html',
  styleUrl: './grade-modal.component.css'
})
export class GradeModalComponent implements AfterViewInit {
  
  modalEl!: HTMLElement | null;
  modal!: Modal;

  assignmentId = input.required<number>();
  selected = input.required<StudentAssignmentSubmissionDto | undefined>();
  points = input.required<number>()

  fileUrls = signal<MaterialDetailsFilePreview[]>([]);
  submissionAttachments = signal<AssignmentSubmissionAttachmentsDto | undefined>(undefined);
  
  studentGradedOutput = output<string>();

  studentGradeForm!: FormGroup;

  constructor(private assignmentService: AssignmentService, private resourceService: ResourceService, private submissionService: SubmissionService) {
    effect(() => {
      if(this.selected()) {
        this.patchValue();
        this.loadSubmittedAttachments();
      }

      if(this.points() && !this.studentGradeForm) {
        this.studentGradeForm = new FormGroup({
          enrollmentId: new FormControl('', { validators: [Validators.required] }),
          submissionId: new FormControl(''),
          score: new FormControl(0, { validators: [Validators.required, Validators.min(0), Validators.max(this.points())] }),
          feedback: new FormControl('')
        })
      }
    })
  }

  ngAfterViewInit(): void {
    this.modalEl = document.getElementById('grading-modal');
    this.modal = new Modal(this.modalEl);
  }

  openModal() {
    this.reset();
    this.modal.show();
  }

  closeModal() {
    this.reset();
    this.modal.hide();
  }

  reset() {
    this.fileUrls.set([]);
  }

  prepareFileName(rawFileName: string) {
    return extractFileName(rawFileName);
  }

  getFileIcon(type: string) {
    return getFileIcon(type);
  }

  saveGrade() {
    if(this.studentGradeForm.valid) {
      const form = this.studentGradeForm.value;
      console.log(form);
      this.submissionService.saveAssignmentGrade(form).subscribe({
        next: (res) => {
          console.log(res.message);
          this.studentGradedOutput.emit(res.message);
          this.closeModal();
        },
        error: (res) => console.log(`Error saving student grade: ${res.message}`)
        
      })
    }
  }

  private patchValue() {
    this.studentGradeForm.patchValue({
      score: this.selected()?.score != null ? this.selected()?.score : '',
      enrollmentId: this.selected()?.enrollmentId,
      submissionId: this.selected()?.id,
      feedback: this.selected()?.feedback
    })
  }

  private loadSubmittedAttachments() {
    this.assignmentService.getSubmittedAttachments(this.assignmentId(), this.selected()?.enrollmentId!, 'teacher').subscribe({
      next: (res) => {
        console.log(res);
        this.submissionAttachments.set(res);
        this.loadFiles();
      },
      error: (err) => console.log(`Error fetching submission attachments: ${err.message}`)
      
    })
  }

  private loadFiles() {
    if(this.submissionAttachments()?.fileUrls) {
      for(const fileUrl of this.submissionAttachments()?.fileUrls!) {
        this.resourceService.getFile(fileUrl).subscribe({
          next: (res) => {
            console.log(res);
            
            this.fileUrls().push({url: URL.createObjectURL(res), type: res.type, fileName: fileUrl.substring(fileUrl.lastIndexOf('/') + 1)});
          },
          error: (res) => console.log(`Error loading files: ${res}`)
        })
      }
    }
  }
}
