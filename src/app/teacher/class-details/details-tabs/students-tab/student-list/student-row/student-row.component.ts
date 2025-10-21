import { AfterViewInit, Component, input, output } from '@angular/core';
import { IconsModule } from '../../../../../../icons/icons.module';
import { TeacherClassDetailsStudentDto } from '../../../../../../core/models/output/response-dto';
import { StudentCheckedOutput } from '../../../../../../core/models/output/dto';
import { Dropdown } from 'flowbite';

@Component({
  selector: 'app-student-row',
  imports: [IconsModule],
  templateUrl: './student-row.component.html',
  styleUrl: './student-row.component.css'
})
export class StudentRowComponent implements AfterViewInit {
  triggerEl!: HTMLElement;
  dropdownEl!: HTMLElement;
  dropdown!: Dropdown;

  ngAfterViewInit(): void {
    this.dropdownEl = document.getElementById(`studentActionDropdown${this.student().id}`)!
    this.triggerEl = document.getElementById(`triggerBtn${this.student().id}`)!
    this.dropdown = new Dropdown(this.dropdownEl, this.triggerEl);
  }

  student = input.required<TeacherClassDetailsStudentDto>();
  isChecked = input.required<boolean>();

  // Output
  checkboxClickedEvent = output<StudentCheckedOutput>();

  checkboxClicked(event: any) {
    this.checkboxClickedEvent.emit({
      id: event.target.value,
      isChecked: event.target.checked
    })
  }
}
