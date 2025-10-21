import { Component, input } from '@angular/core';
import { ClassworkTabComponent } from './classwork-tab/classwork-tab.component';

@Component({
  selector: 'app-details-tab',
  imports: [ClassworkTabComponent],
  templateUrl: './details-tab.component.html',
  styleUrl: './details-tab.component.css'
})
export class DetailsTabComponent {

  classId = input.required<number>();
  subjectCode = input.required<string>();

}
