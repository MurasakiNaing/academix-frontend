import { AfterViewInit, Component, input, OnInit, output } from '@angular/core';
import Modal from 'flowbite/lib/esm/components/modal';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IconsModule } from '../../icons/icons.module';
import { whiteSpaceValidator } from '../custom-validators';
@Component({
  selector: 'app-add-link-modal',
  imports: [IconsModule, ReactiveFormsModule],
  templateUrl: './add-link-modal.component.html',
  styleUrl: './add-link-modal.component.css'
})
export class AddLinkModalComponent implements AfterViewInit {
  
  modalEl!: HTMLElement | null;
  modal!: Modal;

  role = input.required<'teacher' | 'student'>();

  // form
  addLinkForm: FormGroup = new FormGroup({
    link: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] })
  });

  // input
  type = input.required<string>();

  // Output
  linkAdded = output<string>();

  ngAfterViewInit(): void {
    this.modalEl = document.getElementById(`add-link-modal-${this.type()}`);
    this.modal = new Modal(this.modalEl, {backdrop: 'static'});
  }

  openModal() {
    this.modal.show();
     document.getElementById('modal-backdrop')?.classList.remove('hidden');
  }

  closeModal() {
    this.modal.hide();
    document.getElementById('modal-backdrop')?.classList.add('hidden');
    this.addLinkForm.reset();
  }

  addLink() {
    if(this.addLinkForm.valid) {
      const form = this.addLinkForm.value;
      this.linkAdded.emit(form.link);
      this.closeModal();
    }
  }

}
