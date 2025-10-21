import { Component, input } from '@angular/core';
import { GradeTableDto } from '../../../../core/models/output/response-dto';

@Component({
  selector: 'app-grades-tab',
  imports: [],
  templateUrl: './grades-tab.component.html',
  styleUrl: './grades-tab.component.css'
})
export class GradesTabComponent {

  gradeTableDto = input.required<GradeTableDto | null>();

  calculateAverage(examId: number) {
    let total = 0;
    let count = 0;

    if(this.gradeTableDto()) {
      for(const student of this.gradeTableDto()!.students) {
        const grade = student.grades.find(g => g.examId === examId);
        if(grade && grade.score !== null) {
          total += grade.score;
          count++;
        }
      }
    }
    return count > 0 ? parseFloat((total / count).toFixed(2)) : 0;
  }

}
