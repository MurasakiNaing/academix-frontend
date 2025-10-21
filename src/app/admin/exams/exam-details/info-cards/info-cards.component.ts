import { Component, input } from '@angular/core';
import { AdminExamDetailsDto } from '../../../../core/models/output/response-dto';
import { formatTime } from '../../../../shared/utils';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-info-cards',
  imports: [DatePipe],
  templateUrl: './info-cards.component.html',
  styleUrl: './info-cards.component.css'
})
export class InfoCardsComponent {
  examInfo = input.required<AdminExamDetailsDto>();

  formatTime(timeStr: string): string {
    if(timeStr) {
      return formatTime(timeStr);
    }
    return '';
  }
}
