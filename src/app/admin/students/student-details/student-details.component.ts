import { Component, effect, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../../icons/icons.module';
import { ActivatedRoute } from '@angular/router';
import { ProfileImageService } from '../../../core/services/profile-image/profile-image.service';
import { StudentService } from '../../../core/services/student/student.service';
import { StudentDetailsDto } from '../../../core/models/output/response-dto';
import { PerfomanceRecordComponent } from './perfomance-record/perfomance-record.component';
import { StudentInfoComponent } from './student-info/student-info.component';

@Component({
  selector: 'app-student-details',
  imports: [IconsModule, PerfomanceRecordComponent, StudentInfoComponent],
  templateUrl: './student-details.component.html',
  styleUrl: './student-details.component.css'
})
export class StudentDetailsComponent implements OnInit {
  
  profileImageUrl = signal<string>('');
  id = signal<number>(0);
  studentDetails = signal<StudentDetailsDto | null>(null);

  constructor(private route: ActivatedRoute, private profileServce: ProfileImageService, private studentService: StudentService) {}

  ngOnInit(): void {
    this.id.set(Number(this.route.snapshot.paramMap.get('id')));
    this.getProfileImage(this.id());
    this.loadDetails(this.id());
  }

  loadDetails(id: number) {
    this.studentService.getStudentById(id).subscribe({
      next: (response) => {
        console.log(response);
        
        this.studentDetails.set(response);
      },
      error: (error) => {
        console.error('Error fetching student details:', error);
      }
    })
  }

  getProfileImage(id: number) {
    this.profileServce.getProfileImage(id, 'student').subscribe({
      next: (imageBlob: Blob) => {
        this.profileImageUrl.set(URL.createObjectURL(imageBlob));
      },
      error: (error) => {
        console.error('Error fetching profile image:', error);
      }
    }
    );
  }

}
