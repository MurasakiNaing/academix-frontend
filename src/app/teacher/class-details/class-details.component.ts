import { Component, OnInit, signal } from '@angular/core';
import { DetailsTabsComponent } from './details-tabs/details-tabs.component';
import { ClassService } from '../../core/services/class/class.service';
import { ActivatedRoute } from '@angular/router';
import { TeacherClassDetails, UserClassesDto } from '../../core/models/output/response-dto';

@Component({
  selector: 'app-class-details',
  imports: [DetailsTabsComponent],
  templateUrl: './class-details.component.html',
  styleUrl: './class-details.component.css'
})
export class ClassDetailsComponent implements OnInit {

  // signals
  teacherClassesDto = signal<TeacherClassDetails>({} as TeacherClassDetails);

  classId!: number;
  subjectCode!: string;

  constructor(private classService: ClassService, private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.classId = Number(this.route.snapshot.paramMap.get('id'));
    this.subjectCode = this.route.snapshot.paramMap.get('code')!;
    this.classService.getTeacherClassDetails(this.classId, this.subjectCode).subscribe({
      next: (res) => {
        console.log('Success');
        this.teacherClassesDto.set(res);
        console.log(res);
        
      },
      error: (err) => {
        console.log(`Error loading class details ${err}`);
      }
    });
  }



}
