import { Component, OnInit, signal } from '@angular/core';
import { ClassService } from '../../core/services/class/class.service';
import { StudentClassDetailsDto } from '../../core/models/output/student-response-dto';
import { ActivatedRoute } from '@angular/router';
import { formatTime } from '../../shared/utils';
import { IconsModule } from '../../icons/icons.module';
import { DetailsTabComponent } from './details-tab/details-tab.component';

@Component({
  selector: 'app-class-details',
  imports: [IconsModule, DetailsTabComponent],
  templateUrl: './class-details.component.html',
  styleUrl: './class-details.component.css'
})
export class ClassDetailsComponent implements OnInit  {

  subjectCode = signal<string>('');
  classId = signal<number>(0);
  studentClassDetails = signal<StudentClassDetailsDto | undefined>(undefined);

  constructor(private classService: ClassService, private route: ActivatedRoute) {}
  
  ngOnInit(): void {
    this.subjectCode.set(this.route.snapshot.paramMap.get('code')!);
    this.classId.set(Number(this.route.snapshot.paramMap.get('id')))
    if(this.subjectCode() && this.classId()) {
      this.classService.getStudentClassDetails(this.subjectCode(), this.classId()).subscribe({
        next: (res) => {
          this.studentClassDetails.set(res);
        },
        error: (res) => console.log(`Error fetching class details: ${res.error}`)
        
      })
    }
  }

  convertToTwelveHoursFormat(time: string) {
    return formatTime(time);
  }

}
