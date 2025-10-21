import { Component, OnInit, signal } from '@angular/core';
import { CarouselComponent } from '../../shared/carousel/carousel.component';
import { TeacherService } from '../../core/services/teacher/teacher.service';
import { RouterLink } from '@angular/router';
import { DashboardDto } from '../../core/models/output/response-dto';
import { formatTime } from '../../shared/utils';

@Component({
  selector: 'app-dashboard',
  imports: [CarouselComponent, RouterLink],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  dashboardDto = signal<DashboardDto | undefined>(undefined);

  constructor(private teacherService: TeacherService) {}
  
  ngOnInit(): void {
    this.teacherService.getDashboardData().subscribe({
      next: (response) => {
        console.log('good');
        console.log(response);
        this.dashboardDto.set(response)
      }
    })
  }
  
  formatTimeTo12HourFmt(timeStr: string): string {
    return formatTime(timeStr);
  }

  
}
