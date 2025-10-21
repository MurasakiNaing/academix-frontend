import { Component, OnInit, signal, ViewChild, viewChild } from '@angular/core';
import { ClassworkTabComponent } from './classwork-tab/classwork-tab.component';
import { ActivatedRoute } from '@angular/router';
import { StudentsTabComponent } from './students-tab/students-tab.component';
import { StudentService } from '../../../core/services/student/student.service';
import { GradeTableDto, TeacherClassDetailsStudentDto } from '../../../core/models/output/response-dto';
import { ExamsTabComponent } from './exams-tab/exams-tab.component';
import { GradesTabComponent } from './grades-tab/grades-tab.component';
import { ExamResultService } from '../../../core/services/exam-result/exam-result.service';

@Component({
  selector: 'app-details-tabs',
  imports: [ClassworkTabComponent, StudentsTabComponent, ExamsTabComponent, GradesTabComponent],
  templateUrl: './details-tabs.component.html',
  styleUrl: './details-tabs.component.css'
})
export class DetailsTabsComponent implements OnInit {

  // signals
  classId = signal<number>(0);
  code = signal<string>('');
  students = signal<TeacherClassDetailsStudentDto[]>([]);
  grades = signal<GradeTableDto | null>(null);

  activeTab = signal<string>('classwork')

  constructor(private route: ActivatedRoute, private studentService: StudentService, private examResultService: ExamResultService) {}
  
  ngOnInit(): void {
    this.classId.set(Number(this.route.snapshot.paramMap.get('id')));
    this.code.set(this.route.snapshot.paramMap.get('code')!);
  }

  onTabClicked(clickedTab: string) {
    if(this.activeTab() === clickedTab) return
    console.log(`Switched to ${clickedTab} Tab`);
    this.activeTab.set(clickedTab);
    if(this.activeTab() === 'students') {
      this.loadStudents();
    } else if(this.activeTab() === 'grades') {
      this.loadGradeTable();
    }
  }

  private loadStudents() {
    this.studentService.getStudentsByClassAndSubject(this.classId(), this.code()).subscribe({
      next: (res) => {
        console.log(res);
        this.students.set(res.map(student => ({
          ...student,
          checked: false
        })));
      },
      error: (res) => console.log(`Error fetching students: ${res.error.message}`)
    });
  }

  private loadGradeTable() {
    this.examResultService.getGradeTableData(this.classId(), this.code()).subscribe({
      next: (res) => {
        console.log(res);
        this.grades.set(res);
      },
      error: (res) => console.log(`Error fetching data: ${res.error}`)
    })
  }
}
