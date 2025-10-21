import { Component, OnInit, signal } from '@angular/core';
import { ClassInfoComponent } from './class-info/class-info.component';
import { IconsModule } from '../../../icons/icons.module';
import { ClassService } from '../../../core/services/class/class.service';
import { ClassDetailsDto } from '../../../core/models/output/response-dto';
import { ActivatedRoute, Router } from '@angular/router';
import { UpdateClassStatusForm } from '../../../core/models/input/update-form';

@Component({
  selector: 'app-details',
  imports: [ClassInfoComponent, IconsModule],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css'
})
export class DetailsComponent implements OnInit {

  classDetails = signal<ClassDetailsDto | null>(null);
  constructor(private route: ActivatedRoute, private classService: ClassService, private router: Router) { }

  ngOnInit(): void {
    let id = Number(this.route.snapshot.paramMap.get('id'));
    this.classService.getClassDetails(id).subscribe({
      next: (response) => {
        this.classDetails.set(response);
        console.log(response);
      },
      error: (err) => console.log(err)
    });
  }

  changeClassStatus() {
    if(this.classDetails()) {
      let form: UpdateClassStatusForm = { id: this.classDetails()!.schoolClass.id, isCurrent: !this.classDetails()!.schoolClass.isCurrent };
      
      this.classService.changeStatus(form).subscribe({
        next: (response) => {
          console.log(response.message);
          this.refreshPage();
        },
        error: (error) => console.log("Error changing status: " + error)
        
      }
      );
    }
  }

  private refreshPage() {
    const currentUrl = this.router.url;
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
      this.router.navigate([currentUrl]);
    });
  }

}
