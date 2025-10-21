import { AfterViewInit, Component, input, output } from '@angular/core';
import { IconsModule } from '../../../../../icons/icons.module';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { whiteSpaceValidator } from '../../../../../shared/custom-validators';
import Modal from 'flowbite/lib/esm/components/modal';
import { CreateTopicForm } from '../../../../../core/models/input/register-form';
import { TopicService } from '../../../../../core/services/topic/topic.service';

@Component({
  selector: 'app-create-topic-modal',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './create-topic-modal.component.html',
  styleUrl: './create-topic-modal.component.css'
})
export class CreateTopicModalComponent implements AfterViewInit {
  
  // Modal
  modalEl!: HTMLElement | null;
  modal!: Modal;

  // Inputs
  classId = input.required<number>();
  subjectCode = input.required<string>();

  // output
  topicAdded = output<void>();

  constructor(private topicService: TopicService) {}

  ngAfterViewInit(): void {
    this.modalEl = document.getElementById('create-topic-modal');
    this.modal = new Modal(this.modalEl);
  }

  createTopicForm: FormGroup = new FormGroup({
    topicName: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] })
  })

  openModal() {
    this.modal.show();
  }

  closeModal() {
    this.createTopicForm.reset();
    this.modal.hide();
  }

  createTopic() {
    if(this.createTopicForm.valid) {
      const form : CreateTopicForm = this.createTopicForm.value;
      form.subjectCode = this.subjectCode();
      form.schoolClassId = this.classId();
      console.log(form);
      this.topicService.addTopic(form).subscribe({
        next: (res) => {
          console.log(res);
          this.closeModal();
          this.topicAdded.emit();
        },
        error: (err) => {
          console.log(`Error creating topic: ${err.error.message}`);
        }
      });
    }
  }

}
