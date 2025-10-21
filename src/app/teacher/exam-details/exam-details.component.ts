import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ExamService } from '../../core/services/exam/exam.service';
import { TeacherExamDetails } from '../../core/models/output/response-dto';
import { DatePipe, NgClass } from '@angular/common';
import { FeedbackModalComponent } from './feedback-modal/feedback-modal.component';
import { ExamFeedbackOutput } from '../../core/models/output/dto';
import { AddExamResultForm } from '../../core/models/input/register-form';
import { ExamResultService } from '../../core/services/exam-result/exam-result.service';
import { FormsModule } from '@angular/forms';
import { IconsModule } from '../../icons/icons.module';

@Component({
  selector: 'app-exam-details',
  imports: [IconsModule, DatePipe, NgClass, FeedbackModalComponent, FormsModule],
  templateUrl: './exam-details.component.html',
  styleUrl: './exam-details.component.css'
})
export class ExamDetailsComponent implements OnInit {

  examId!: number;
  classId!: number;
  subjectCode!: string;

  // signals
  examDetails = signal<TeacherExamDetails | null>(null);
  originalDetails = signal<TeacherExamDetails | null>(null);

  constructor(private route: ActivatedRoute, private examService: ExamService, private examResultService: ExamResultService) {}

  ngOnInit(): void {
    this.examId = Number(this.route.snapshot.paramMap.get('examId')!);
    this.classId = Number(this.route.snapshot.paramMap.get('classId')!);
    this.subjectCode = this.route.snapshot.paramMap.get('code')!;

    this.loadExamDetails();
    
  }

  handleFeedbackAdded(event: ExamFeedbackOutput) {
    this.examDetails.update(current => {
      if(!current) return current;

      const updatedStudents = current.students.map( student => {
        if(student.enrollmentId === event.enrollmentId) {
          return {
            ...student,
            feedback: event.feedback
          };
        }
        return student;
      })
      return {
        ...current,
        students: updatedStudents
      }
    });
    this.checkChangesMade(event.enrollmentId)
  }

  saveExamGrades() {
    const details = this.examDetails();
    if(!details) return;

    const form: AddExamResultForm = {
      examId: details.examDetails.examId,
      results: details.students.filter(student => student.changesMade).map(student => ({
        enrollmentId: student.enrollmentId,
        examResultId: student.examResultId,
        score: student.score,
        feedback: student.feedback
      }))
    }
    this.examResultService.saveExamResults(form).subscribe({
      next: (res) => {
        console.log(res);
        this.loadExamDetails();
      },
      error: (res) => console.log(`Error saving exam grades. ${res}`)
    })
  }

  onScoreChanged(id: number) {
    this.checkChangesMade(id);
  }

  getGradedCount() {
    return this.examDetails()?.students.filter(s => s.examResultId !== null).length;
  }

  getPendingCount() {
    return this.examDetails()?.students.filter(s => s.examResultId === null).length;
  }

  getAverageScore(): number | null {
    const students = this.examDetails()?.students ?? [];
    const scored = students.filter(s => s.score !== null && s.score !== undefined);

    if (scored.length === 0) return null;

    const total = scored.reduce((sum, s) => sum + s.score!, 0);
    return Math.round((total / scored.length) * 100) / 100; 
  }

  checkChangesMade(id: number) {
    const current = this.examDetails();
    const original = this.originalDetails();

    if (!current || !original) return;

    const currStudent = current.students.find(s => s.enrollmentId === id);
    const origStudent = original.students.find(s => s.enrollmentId === id);

    if (!currStudent || !origStudent) return;

    const scoreChanged = currStudent.score !== origStudent.score;
    const feedbackChanged = currStudent.feedback !== origStudent.feedback;

    currStudent.changesMade = scoreChanged || feedbackChanged;

    // Trigger signal update (if using signal mutability)
    this.examDetails.set({ ...current });
  }

  hasAnyChanges(): boolean {
    const details = this.examDetails();
    return details?.students.some(s => s.changesMade) ?? false;
  }

  private loadExamDetails() {
    this.examService.getTeacherExamDetails(this.classId, this.subjectCode, this.examId).subscribe({
      next: (res) => {
        this.examDetails.set(this.prepareExamDetails(res));
        this.originalDetails.set(structuredClone(res));
      },
      error: (res) => console.log(`Error fetching exam details: ${res.err.message}`)
    })
  }

  private prepareExamDetails(raw: TeacherExamDetails) {
    return {... raw, students: raw.students.map(s => ({...s, changesMade: false}))};
  }
}
