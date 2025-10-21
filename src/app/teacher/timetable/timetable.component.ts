import { Component, OnInit, signal } from '@angular/core';
import { SharedTimetableComponent } from '../../shared/timetable/shared-timetable.component';
import { TimetableService } from '../../core/services/timetable/timetable.service';
import { TimetableDto, PeriodsDto } from '../../core/models/output/response-dto';

@Component({
  selector: 'app-timetable',
  imports: [SharedTimetableComponent],
  templateUrl: './timetable.component.html',
  styleUrl: './timetable.component.css'
})
export class TimetableComponent implements OnInit {

  break = {startTime: '', endTime: ''}

  timetableDto = signal<TimetableDto | null>(null);
  periods = signal<PeriodsDto>({} as PeriodsDto);

  constructor(private timetableService: TimetableService) {}
  
  ngOnInit(): void {
    this.timetableService.getTeacherTimetable(1).subscribe({
      next: (res) => {
        this.timetableDto.set(res);
        console.log(this.timetableDto());
        
        this.periods.set(res.periods);
      }
    });
  }

}
