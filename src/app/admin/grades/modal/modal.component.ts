import { Component, OnInit, output, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { GradeService } from '../../../core/services/grade/grade.service';
import { Modal } from 'flowbite';

@Component({
  selector: 'app-modal',
  imports: [IconsModule],
  templateUrl: './modal.component.html',
  styleUrl: './modal.component.css'
})
export class ModalComponent implements OnInit {

  modalEl!: HTMLElement | null;
  modal!: Modal;
  gradeName = signal<string>('');
  gradeRegistered = output<void>();

  constructor(private gradeService: GradeService) {}

  ngOnInit(): void {
    this.modalEl = document.getElementById('add-grade-modal');
    this.modal = new Modal(this.modalEl);
  }

  addGrade(event: Event) {
    event.preventDefault();
    this.gradeService.addGrade(this.gradeName()).subscribe({
      next: (response) => {
        console.log(response);
        this.closeModal();
        this.gradeRegistered.emit();
      },
      error: (error) => {
        console.error('Error adding grade:', error);
      }
    })
  }

  updateInput(event: Event) {
    const input = event.target as HTMLInputElement;
    this.gradeName.set(input.value);    
  }

  openModal() {
    this.modal.show();
  }

  closeModal() {
    this.modal.hide();
  }

}
