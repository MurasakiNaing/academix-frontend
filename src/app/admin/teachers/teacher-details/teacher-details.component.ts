import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProfileImageService } from '../../../core/services/profile-image/profile-image.service';

@Component({
  selector: 'app-teacher-details',
  imports: [],
  templateUrl: './teacher-details.component.html',
  styleUrl: './teacher-details.component.css'
})
export class TeacherDetailsComponent implements OnInit {

  profileImageUrl = signal<string>('');

  constructor(private route: ActivatedRoute, private profileServce: ProfileImageService) {}
  
  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.getProfileImage(id);
  }

  getProfileImage(id: number) {
    this.profileServce.getProfileImage(id, 'teacher').subscribe({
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
