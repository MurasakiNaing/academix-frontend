import { Component, ElementRef, HostListener, OnInit, signal, ViewChild } from '@angular/core';
import { NavbarComponent } from '../../shared/navbar/navbar.component';
import { CarouselComponent } from '../../shared/carousel/carousel.component';
import { StudentService } from '../../core/services/student/student.service';
import { DashboardDto } from '../../core/models/output/response-dto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  imports: [CarouselComponent, RouterLink],
  standalone: true,
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {

  dashboardDto = signal<DashboardDto | undefined>(undefined);

  constructor(private studentService: StudentService) {}
  
  ngOnInit(): void {
    this.studentService.getStudentDashboard().subscribe({
      next: (response) => {
        console.log('good');
        console.log(response);
        this.dashboardDto.set(response)
      }
    })
  }

  subjects = ['Accounting', 'Business', 'Economics', 'Finance', 'Marketing', 'Management', 'Statistics'];
  
}
