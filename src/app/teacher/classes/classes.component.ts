import { Component, OnInit, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { ClassService } from '../../core/services/class/class.service';
import { TeacherClassListDto } from '../../core/models/output/response-dto';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-classes',
  imports: [IconsModule, RouterLink],
  templateUrl: './classes.component.html',
  styleUrl: './classes.component.css'
})
export class ClassesComponent implements OnInit {

  classes = signal<TeacherClassListDto[]>([]);
  constructor(private classService: ClassService) {}
  
  ngOnInit(): void {
    this.loadClasses();
  }

  filter() {
    const curriculum = document.getElementById('curriculum') as HTMLSelectElement;
    const status =  document.getElementById('status') as HTMLSelectElement;

    this.loadClasses(status.value, curriculum.value)
  }

  private loadClasses(status?: string, curriculum?: string) {
    if(status || curriculum) {
      this.classService.loadTeacherClasses(status, curriculum).subscribe({
      next: (res) => {
        console.log(res);
        
        this.classes.set(res);
      },
      error: (res) => console.log(`Error fetching classes: ${res.error}`)
      
    })
    } else {
      this.classService.loadTeacherClasses().subscribe({
      next: (res) => {
        this.classes.set(res);
        console.log(res);
        
      },
      error: (res) => console.log(`Error fetching classes: ${res.error}`)
    })
    }
  }

}
