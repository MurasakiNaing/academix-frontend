import { AfterViewInit, Component, input, OnInit, output } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import Modal from 'flowbite/lib/esm/components/modal';
import { whiteSpaceValidator } from '../../../shared/custom-validators';
import { IconsModule } from '../../../icons/icons.module';
import { ExamFeedbackOutput } from '../../../core/models/output/dto';

@Component({
  selector: 'app-feedback-modal',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './feedback-modal.component.html',
  styleUrl: './feedback-modal.component.css'
})
export class FeedbackModalComponent implements AfterViewInit, OnInit {
  
  modalEl!: HTMLElement;
  modal!: Modal;

  enrollmentId = input.required<number>();
  studentName = input.required<string>();
  feedback = input.required<string>();

  feedbackAdded = output<ExamFeedbackOutput>();

  feedbackForm!: FormGroup;

  ngAfterViewInit(): void {
    this.modalEl = document.getElementById('fb-modal-' + this.enrollmentId())!;
    this.modal = new Modal(this.modalEl);
  }

  ngOnInit(): void {
    this.feedbackForm = new FormGroup({
      enrollmentId: new FormControl(''),
      feedback: new FormControl(this.feedback(), { validators: [Validators.required, whiteSpaceValidator] })
    });
  }

  toggleModal(){
    this.modal.toggle();
    if(!this.feedback()) {
      this.feedbackForm.reset();
    }
  }

  saveFeedback() {
    if(this.feedbackForm.valid) {
      const form: ExamFeedbackOutput = { enrollmentId: this.enrollmentId(), feedback: this.feedbackForm.value.feedback! }
      this.feedbackAdded.emit(form);
      this.modal.toggle();
    }
  }

}
