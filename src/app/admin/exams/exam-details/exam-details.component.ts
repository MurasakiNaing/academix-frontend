import { Component, OnInit, signal } from '@angular/core';
import { ExamService } from '../../../core/services/exam/exam.service';
import { ActivatedRoute } from '@angular/router';
import { AdminExamDetailsDto } from '../../../core/models/output/response-dto';
import { InfoCardsComponent } from './info-cards/info-cards.component';
import { ExamClassListComponent } from './exam-class-list/exam-class-list.component';

@Component({
  selector: 'app-exam-details',
  imports: [InfoCardsComponent, ExamClassListComponent],
  templateUrl: './exam-details.component.html',
  styleUrl: './exam-details.component.css'
})
export class ExamDetailsComponent implements OnInit {

  examDetails = signal<AdminExamDetailsDto>({} as AdminExamDetailsDto);

  constructor(private route: ActivatedRoute, private examService: ExamService) {}

  ngOnInit(): void {
    this.fetchData();
  }

  fetchData() {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.examService.getExamDetails(id).subscribe({
      next: (response) => {
        this.examDetails.set(response);
        console.log(this.examDetails());
      },
      error: (err) => console.log(err)
    });
  }

}
