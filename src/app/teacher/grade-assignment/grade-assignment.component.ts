import { Component, OnInit, signal, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ResourceService } from '../../core/services/resource/resource.service';
import { MaterialDetailsDto, StudentAssignmentSubmissionDto } from '../../core/models/output/response-dto';
import { MaterialDetailsFilePreview } from '../../core/models/output/dto';
import { extractFileName, getFileIcon, showSnackBar } from '../../shared/utils';
import { IconsModule } from '../../icons/icons.module';
import { DatePipe, NgClass } from '@angular/common';
import { AssignmentService } from '../../core/services/assignment/assignment.service';
import { GradeModalComponent } from './grade-modal/grade-modal.component';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-grade-assignment',
  imports: [IconsModule, DatePipe, NgClass, GradeModalComponent],
  templateUrl: './grade-assignment.component.html',
  styleUrl: './grade-assignment.component.css'
})
export class GradeAssignmentComponent implements OnInit {

  @ViewChild('gradingModal') gradingModalComponent!: GradeModalComponent;

  isAssignmentOver = signal<boolean>(false);

  materialId!: number;
  classId!: number;

  materialDetails = signal<MaterialDetailsDto | null>(null);
  studentsSubmissions = signal<StudentAssignmentSubmissionDto[]>([]);
  fileUrls = signal<MaterialDetailsFilePreview[]>([]);

  selectedStudent = signal<StudentAssignmentSubmissionDto | undefined>(undefined);
  enrollmentId = signal<number | undefined>(undefined);

  constructor(private resourceService: ResourceService, private assignmentService: AssignmentService, private route: ActivatedRoute, private snackBar: MatSnackBar) {}
  
  ngOnInit(): void {
    this.classId = Number(this.route.snapshot.paramMap.get('id'));
    this.materialId = Number(this.route.snapshot.paramMap.get('materialId'));
    this.loadDetails();
    this.loadSubimssions();
  }

  prepareFileName(rawFileName: string) {
      return extractFileName(rawFileName);
  }

  getAssignmentStatus(deadlineStr: string) {
    return new Date() > new Date(deadlineStr);
  }

  getFileIcon(type: string) {
    return getFileIcon(type);
  }

  openModal(event: any) {
    const selected = this.studentsSubmissions().find(s => s.enrollmentId == event.target.id);
    if (selected) {
      this.enrollmentId.set(selected.enrollmentId)
      this.selectedStudent.set({...selected});
      this.gradingModalComponent.openModal();
    }
  }
  
  handleStudentGraded(message: string) {
    showSnackBar(this.snackBar, message);
    this.loadSubimssions();
  }

  private loadFiles() {
    if(this.materialDetails()?.fileUrls) {
      for(const fileUrl of this.materialDetails()?.fileUrls!) {
        this.resourceService.getFile(fileUrl).subscribe({
          next: (res) => {
            console.log(res);
            
            this.fileUrls().push({url: URL.createObjectURL(res), type: res.type, fileName: fileUrl.substring(fileUrl.lastIndexOf('/') + 1)});
          },
          error: (res) => console.log(`Error loading files: ${res}`)
        })
      }
    }
  }

  private loadDetails() {
    this.resourceService.getMaterialDetails('assignment', this.materialId).subscribe({
      next: (res) => {
        console.log(res);
        this.materialDetails.set(res);
        this.isAssignmentOver.set(this.getAssignmentStatus(res.deadline));
        this.loadFiles();
      },
      error: (res) => console.log(`Error fetching material details: ${res}`)
    })
  }

  private loadSubimssions() {
    this.assignmentService.getStudentsSubmissions(this.materialId, this.classId).subscribe({
      next: (res) => {
        console.log(res);
        this.studentsSubmissions.set(res);
      },
      error: (res) => console.log(`Error fetching students' submissions: ${res.error.message}`)
    })
  }

}
