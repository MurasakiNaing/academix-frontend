import { Component, OnInit, signal } from '@angular/core';
import { PeriodsDto, TimetableClassInfo, TimetableDto, TimetablePeriodDto } from '../../core/models/output/response-dto';
import { SharedTimetableComponent } from '../../shared/timetable/shared-timetable.component';
import { ActivatedRoute } from '@angular/router';
import { TimetableService } from '../../core/services/timetable/timetable.service';
import { IconsModule } from '../../icons/icons.module';
import { TimetableModalComponent } from './timetable-modal/timetable-modal.component';
import { AddPeriodForm, CreateTimetableForm, UpdateTimetableForm } from '../../core/models/input/register-form';
import { TimeRange, TimetableCell } from '../../core/models/input/input-dto';
import { Modal } from 'flowbite';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { SubjectMetadata, TeacherMetadata } from '../../core/models/output/metadata-response';
import { TimetableSubjectDto, TimetableTeacherDto } from '../../core/models/output/dto';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-timetable',
  imports: [SharedTimetableComponent, IconsModule, TimetableModalComponent, ReactiveFormsModule],
  templateUrl: './timetable.component.html',
  styleUrl: './timetable.component.css'
})
export class TimetableComponent implements OnInit {
  
  // Signals
  timetableDto = signal<TimetableDto>({} as TimetableDto);
  periods = signal<PeriodsDto>({} as PeriodsDto);
  subjectMeta = signal<SubjectMetadata[]>([]);
  teacherMeta = signal<TeacherMetadata[]>([]);
  changesMade = signal<boolean>(false);

  break = signal<TimeRange>({} as TimeRange);
  gridStyles = {};
  timeSlots: string[] = []
  id!: number;
  clickedCell!: TimetablePeriodDto | null;

  // Function
  objectKeys = Object.keys

  // Modal
  modalEl!: HTMLElement | null;
  modal!: Modal;

  addPeriodForm: FormGroup = new FormGroup({
    subjectCode: new FormControl('', { validators: [Validators.required] }),
    teacherId: new FormControl({ value: '', disabled: true } , { validators: [Validators.required] }),
    startTime: new FormControl('', { validators: [Validators.required] }),
    endTime: new FormControl('', { validators: [Validators.required] }),
    dayOfWeek: new FormControl('', { validators: [Validators.required] }),
    type: new FormControl('', { validators: [Validators.required] })
  })

  constructor(private route: ActivatedRoute, private timetableService: TimetableService, private snackBar: MatSnackBar) {}

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.loadTimetable(this.id);
    this.modalEl = document.getElementById('timetable-modal');
    this.modal = new Modal(this.modalEl, {
      backdrop: 'static'
    });
  }

  handleTimetableCreate(event: CreateTimetableForm) {
    event.id = this.id
    
    this.timetableService.createTimetable(event).subscribe({
      next: (response) => {
        console.log(response);
        this.loadTimetable(this.id);
      },
      error: (err) => {
        console.log(`Error creating timetable: ${err}`);
      }
    });
  }

  handleCellClicked(event: TimetableCell) {
    const modalTitle = document.getElementById('modal-title') as HTMLHeadingElement;
    this.clickedCell = event.period;
    this.addPeriodForm.patchValue({
      startTime: event.time,
      dayOfWeek: event.day
    })
    if(event.hasPeriod) {
      modalTitle.innerText = 'Edit period'
      const period = this.periods()[event.day][event.time];
      this.loadMetadataTeacher(period.subject.code);
      this.addPeriodForm.patchValue({
        endTime: period.endTime,
        subjectCode: period.subject.code,
        teacherId: period.teacher.id,
        type: 'update'
      })      
    } else {
      modalTitle.innerText = 'New period'
      this.addPeriodForm.patchValue({
        type: 'create'
      })
    }
    this.openModal();
  }

  loadTimetable(id: number) {
    this.timetableService.getTimetable(id).subscribe({
      next: (response) => {
        this.handleLoadTimetableSuccess(response);
        this.loadMetadataSubject();
      },
      error: (err) => {
        console.log(`Error loading Timetable: ${err}`);
      }
    })
  }

  saveTimetable() {
    const form: UpdateTimetableForm = {
      id: this.id,
      periods: this.mapPeriodsToArray(this.periods())
    }
    this.timetableService.updateTimetable(form).subscribe({
      next: (response) => {
        this.changesMade.set(false);
        this.showSnackBar(response.message, 3000)
      },
      error: (err) => {
        this.showSnackBar(err.error.message, 5000)
      }
    })
  }

  addTimetablePeriod() {
    if(this.addPeriodForm.valid) {
      const form: AddPeriodForm = this.addPeriodForm.value;
      const subject = this.subjectMeta().find(sub => sub.code === form.subjectCode);
      const teacher = this.teacherMeta().find(tr => tr.id == form.teacherId);
      
      const periodDto: TimetablePeriodDto = {
        subject: {...subject} as TimetableSubjectDto,
        teacher: {...teacher} as TimetableTeacherDto,
        classInfo: {} as TimetableClassInfo,
        startTime: form.startTime,
        endTime: form.endTime,
        day: form.dayOfWeek
      }

      if(this.clickedCell) {
        this.updatePeriod(periodDto, this.clickedCell)
      } else {
        this.addPeriod(periodDto)
      }
    }
  }

  onSubjectChosen(event: any) {
    const subjectCode = event.target.value;
    if(subjectCode != '') {
      console.log(subjectCode);
      this.loadMetadataTeacher(subjectCode);
    }
  }

  openModal() {
    this.modal.show();
  }

  closeModal() {
    this.modal.hide();
    this.clickedCell = null;
    this.addPeriodForm.reset({
      subjectCode: '',
      teacherId: { value: '', disabled: true }
    });
  }

  private addPeriod(period: TimetablePeriodDto) {
    if (this.hasOverlap(period)) {
      console.warn('Cannot add period. It overlaps with an existing one.');
      return;
    }
    const current = this.periods();

    // Clone the day's periods or initialize if not present
    const dayPeriods = { ...(current[period.day] || {}) };

    // Add the new period
    dayPeriods[period.startTime] = period;

    // Update the full periods object
    const updated = {
      ...current,
      [period.day]: dayPeriods
    };

    this.periods.set(updated);
    this.closeModal();
    this.changesMade.set(true);
  }
  
  private updatePeriod(period: TimetablePeriodDto, originalPeriod: TimetablePeriodDto) {
    const current = this.periods();
    // Clone the day's periods
    const dayPeriods = { ...current[period.day] };

    // Remove the original period (by original start time)
    delete dayPeriods[originalPeriod.startTime];

    // Add the updated period (by new start time)
    dayPeriods[period.startTime] = period;

    // Update the full periods object
    const updated = {
      ...current,
      [period.day]: dayPeriods
    };

    this.periods.set(updated);
    this.closeModal();
    this.changesMade.set(true);
  }

  private loadMetadataSubject() {
    this.timetableService.getSubjectsMeta(this.id).subscribe({
      next: (response) => {
        this.subjectMeta.set(response);
        console.log(response);
      },
      error: (err) => {
        console.log(`Error loading Subjects: ${err}`);
      }
    });
  }

  private loadMetadataTeacher(subjectCode: string) {
    this.timetableService.getTeachersMeta(subjectCode).subscribe({
      next: (response) => {
        this.teacherMeta.set(response);
        console.log(response);
        this.addPeriodForm.get('teacherId')?.enable();
      },
      error: (err) => {
        console.log(`Error loading Teachers: ${err}`);
      }
    })
  }

  private handleLoadTimetableSuccess(response: TimetableDto) {
    this.timetableDto.set(response)
    this.periods.set(response.periods)
    this.break.set({
      startTime: response.breakTimeStart,
      endTime: response.breakTimeEnd
    })
  }

  private parseTime(timeStr: string): number {
    const [hours, minutes] = timeStr.split(':').map(Number);
    return hours * 60 + minutes; // Convert to total minutes
  }

  private hasOverlap(newPeriod: TimetablePeriodDto): boolean {
    const day = newPeriod.day.trim();
    const newStart = this.parseTime(newPeriod.startTime);
    const newEnd = this.parseTime(newPeriod.endTime);

    const current = this.periods();
    const dayPeriods = current[day] ?? {};

    // Check for overlap with existing periods
    for (const existing of Object.values(dayPeriods) as TimetablePeriodDto[]) {
      const existingStart = this.parseTime(existing.startTime);
      const existingEnd = this.parseTime(existing.endTime);

      const overlaps = newStart < existingEnd && existingStart < newEnd;
      if (overlaps) return true;
    }

    // Check for overlap with break time
    const breakStart = this.parseTime(this.break().startTime);
    const breakEnd = this.parseTime(this.break().endTime);

    const overlapsWithBreak = newStart < breakEnd && breakStart < newEnd;
    if (overlapsWithBreak) return true;

    return false;
  }

  private mapPeriodsToArray(periodsDto: PeriodsDto): AddPeriodForm[] {
    const result: AddPeriodForm[] = [];

    for (const [dayOfWeek, periodsByStartTime] of Object.entries(periodsDto)) {
      for (const period of Object.values(periodsByStartTime)) {
        result.push({
          subjectCode: period.subject.code,
          teacherId: period.teacher.id,
          startTime: period.startTime,
          endTime: period.endTime,
          dayOfWeek: dayOfWeek,
        });
      }
    } 
  return result;
  }

  private showSnackBar(message: string, duration: number) {
    this.snackBar.open(message, 'Close', {
      horizontalPosition: 'right',
      verticalPosition: 'top',
      duration: duration
    });
  }

}
