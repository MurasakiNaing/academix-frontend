import { Component, OnInit, signal } from '@angular/core';
import { TimetableEntry } from '../../core/models/output/dto';
import { SharedTimetableComponent } from '../../shared/timetable/shared-timetable.component';
import { TimetableService } from '../../core/services/timetable/timetable.service';
import { PeriodsDto, TimetableDto } from '../../core/models/output/response-dto';
import { TimeRange } from '../../core/models/input/input-dto';

@Component({
  selector: 'app-timetable',
  imports: [SharedTimetableComponent],
  templateUrl: './timetable.component.html',
  styleUrl: './timetable.component.css'
})
export class TimetableComponent implements OnInit {

  timetableDto = signal<TimetableDto | undefined>(undefined);
  break = signal<TimeRange | undefined>(undefined);
  periods = signal<PeriodsDto | undefined>(undefined);

  constructor(private timetableService: TimetableService) {}
  
  ngOnInit(): void {
    this.timetableService.getStudentTimetable().subscribe({
      next: (res) => {
        console.log(res);
        this.timetableDto.set(res)
        this.periods.set(res.periods)
        this.break.set({startTime: res.breakTimeStart, endTime: res.breakTimeEnd})
      },
      error: (res) => {
        console.log(`Error fetching timetable: ${res.message}`)
      }
    })
  }

}
