import { Component, input } from '@angular/core';
import { TeacherClassDetailsStudentDto } from '../../../../../core/models/output/response-dto';
import { IconsModule } from '../../../../../icons/icons.module';
import { Dropdown } from 'flowbite';
import { FormArray, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { StudentRowComponent } from './student-row/student-row.component';
import { StudentCheckedOutput } from '../../../../../core/models/output/dto';

@Component({
  selector: 'app-student-list',
  imports: [IconsModule, ReactiveFormsModule, StudentRowComponent],
  templateUrl: './student-list.component.html',
  styleUrl: './student-list.component.css'
})
export class StudentListComponent {

  students = input.required<TeacherClassDetailsStudentDto[]>();

  studentsFormArray = new FormArray<FormControl>([])

  form: FormGroup = new FormGroup({
    students: new FormArray([])
  })

  mailToUrl = 'https://mail.google.com/mail/u/0/?fs=1&tf=cm'
  
  selectAll(event: any) {
    this.studentsFormArray.clear();
    if(event.target.checked) {
      this.students().forEach(s => {
        this.studentsFormArray.push(new FormControl({
          id: s.id,
          email: s.email
        }));
      })
    }
  }

  checkboxClicked(event: StudentCheckedOutput) {
    if (event.isChecked) {
      const student = this.students().find(s => s.id == event.id);
      this.studentsFormArray.push(new FormControl({ id: student?.id, email: student?.email }))
    } else {
      const index = this.studentsFormArray.controls.findIndex(x => x.value.id == event.id);
      if (index !== -1) this.studentsFormArray.removeAt(index);
    }
    console.log(this.studentsFormArray.value);
    
  }

  sendEMail() {
    console.log('Email');
    let url = '';
    if(this.studentsFormArray.length > 1) {
      const emails = this.studentsFormArray.value.map(s => s.email).join(',')
      url = `${this.mailToUrl}&bcc=${emails}`
    } else if(this.studentsFormArray.length === 1) {
      url = `${this.mailToUrl}&to=${this.studentsFormArray.value.at(0).email}`
    }
    window.open(url, '_blank')
  }
  
  isAtLeastOneSelected() {
    return this.studentsFormArray.length > 0;
  }

  isStudentSelected(id: number) {
    return this.studentsFormArray.value.some((s: any) => s.id === id);
  }

  isAllSelected(): boolean {
    return this.studentsFormArray.length === this.students().length;
  }


}
