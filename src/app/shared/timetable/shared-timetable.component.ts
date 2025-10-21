import { ChangeDetectorRef, Component, computed, effect, input, OnChanges, output, signal, SimpleChanges } from '@angular/core';
import { PeriodsDto, TimetableDto, TimetablePeriodDto } from '../../core/models/output/response-dto';
import { NgClass, NgStyle } from '@angular/common';
import { TimeRange, TimetableCell } from '../../core/models/input/input-dto';

@Component({
  selector: 'app-shared-timetable',
  imports: [NgStyle, NgClass],
  templateUrl: './shared-timetable.component.html',
  styleUrl: './shared-timetable.component.css'
})
export class SharedTimetableComponent {

  readonly showGrid = computed(() => !!this.timetableDto());

  // Inputs
  break = input.required<TimeRange>();
  timetableDto = input.required<TimetableDto>();
  role = input.required<'user' | 'admin'>();

  period = input.required<PeriodsDto>();
  
  // Output
  cellClicked = output<TimetableCell>();

  // Signals
  days = signal<string[]>(['MONDAY', 'TUESDAY', 'WEDNESDAY', 'THURSDAY', 'FRIDAY', 'SATURDAY', 'SUNDAY']);
  timeSlots = signal<string[]>([]);

  gridStyles = {};

  ngOnInit(): void {
    this.initGridStyle()
  }

  initGridStyle() {
    const timeSlotRows = this.generateTimeSlot().map(() => 'minmax(40px, auto)').join(' ');
    this.gridStyles = {
      'grid-template-columns': '60px repeat(7, 256.6px)',
      'grid-template-rows': `auto ${timeSlotRows}`
    };
  }

  generateTimeSlot() {
    const slots: string[] = [];
    const [startHour, startMin] = this.timetableDto().startTime.split(':').map(Number);
    const [endHour, endMin] = this.timetableDto().endTime.split(':').map(Number);

    let current = new Date();
    current.setHours(startHour, startMin, 0, 0);
    
    const endTime = new Date();
    endTime.setHours(endHour, endMin, 0, 0);

    while(current <= endTime) {
      const hh = current.getHours().toString().padStart(2, '0');
      const mm = current.getMinutes().toString().padStart(2, '0');
      slots.push(`${hh}:${mm}`);
      current.setMinutes(current.getMinutes() + 30);
    }

    this.timeSlots.set(slots);

    return slots;
  }

  getBreakRow(): number {
    if(this.break().startTime && this.break().endTime) {
      const index = this.timeSlots().indexOf(this.break().startTime);
      return index >= 0 ? index + 2 : -1; // +2 for header row and 0-indexing
    }
    return -1;
  }

  getRowSpan(period: TimetablePeriodDto): number {
    const start = this.toMinutes(period.startTime)
    const end = this.toMinutes(period.endTime)
    return (end - start) / 30;
  }

  isPeriodSpanned(day: string, time: string): boolean {
    const period = this.period()[day]?.[time];
    if (period) return false;

    const currentMin = this.toMinutes(time);
    const dayMap = this.period()[day];
    if (!dayMap) return false;

    return Object.values(dayMap).some(period => {
      const startMin = this.toMinutes(period.startTime);
      const endMin = this.toMinutes(period.endTime);
      return currentMin > startMin && currentMin < endMin;
    });
  }

  hasPeriod(day: string, time: string): boolean {    
    return !!this.period()[day]?.[time];
  }

  toMinutes(time: string): number {
    const [h, m] = time.split(':').map(Number)
    return h * 60 + m
  }

  handleCellClicked(event: any) {
    if(this.role() === 'admin') {
      const day = event.target.dataset.day;
      const time = event.target.dataset.time;
  
      const cell: TimetableCell = {
        day: day,
        time: time,
        hasPeriod: this.hasPeriod(day, time),
        period: this.hasPeriod(day, time) ? this.period()[day]?.[time] : null
      }
      this.cellClicked.emit(cell);
    }
  }
}