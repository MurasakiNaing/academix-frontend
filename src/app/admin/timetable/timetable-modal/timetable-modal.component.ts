import { Component, OnInit, output, signal } from '@angular/core';
import { Modal } from 'flowbite';
import { IconsModule } from '../../../icons/icons.module';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CreateTimetableForm } from '../../../core/models/input/register-form';

@Component({
  selector: 'app-timetable-modal',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './timetable-modal.component.html',
  styleUrl: './timetable-modal.component.css'
})
export class TimetableModalComponent implements OnInit {

  modalEl!: HTMLElement | null;
  modal!: Modal;

  timetableCreated = output<CreateTimetableForm>();

  createTimetableForm: FormGroup = new FormGroup({
    startTime: new FormControl('', { validators: [Validators.required] }),
    endTime: new FormControl('', { validators: [Validators.required] }),
    breakTimeStart: new FormControl('', { validators: [Validators.required] }),
    breakTimeEnd: new FormControl('', { validators: [Validators.required] })
  });

  ngOnInit(): void {
    this.modalEl = document.getElementById('add-timetable-modal');
    this.modal = new Modal(this.modalEl);
  }

  submit() {
    if(this.createTimetableForm.valid) {
      const form: CreateTimetableForm = this.createTimetableForm.value;
      this.timetableCreated.emit(form);
      this.closeModal();
    }
  }

  openModal() {
    this.modal.show();
  }

  closeModal() {
    this.modal.hide();
  }

}
