import { Component, input, OnInit, output, signal } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { AbstractResourcePreview } from '../../shared/abstract-resource-preview';
import { LinkPreviewService } from '../../core/services/link-preview/link-preview.service';
import { ResourcePreviewComponent } from '../../shared/resource-preview/resource-preview.component';
import { AddLinkModalComponent } from '../../shared/add-link-modal/add-link-modal.component';
import { AssignmentService } from '../../core/services/assignment/assignment.service';
import { AssignmentSubmissionForm } from '../../core/models/input/register-form';
import { AssignmentSubmissionAttachmentsDto } from '../../core/models/output/student-response-dto';
import { convertBlobToFile } from '../../shared/utils';
import { ResourceService } from '../../core/services/resource/resource.service';

@Component({
  selector: 'app-assignment-upload',
  imports: [IconsModule, ResourcePreviewComponent, AddLinkModalComponent],
  templateUrl: './assignment-upload.component.html',
  styleUrl: './assignment-upload.component.css'
})
export class AssignmentUploadComponent extends AbstractResourcePreview implements OnInit {

  assignmentId = input.required<number>();
  enrollmentId = input.required<number>();
  deadline = input.required<string>();


  submissionStatusOutput = output<string>();

  submittedAssignment = signal<AssignmentSubmissionAttachmentsDto | undefined>(undefined);

  constructor(private linkService: LinkPreviewService, private assignmentService: AssignmentService, private resourceService: ResourceService) {
    super(linkService);
  }
  
  ngOnInit(): void {
    this.fetchSubmittedAttachments();
  }

  addFileClick() {
    const input = document.getElementById('uploadFileInput');
    input?.click();
  }
  
  uploadAssignment() {
    const formData = new FormData();
    const links = this.links().map(link => link.url);

    const form: AssignmentSubmissionForm = {
      id: this.submittedAssignment ? this.submittedAssignment()?.id!: null,
      assignmentId: this.assignmentId(),
      enrollmentId: this.enrollmentId(),
      urlLinks: links,
      uploadType: 'Submission'
    }

    formData.append('form', new Blob([JSON.stringify(form)], { type: 'application/json' }));

    this.selectedFiles().forEach(f => {
      formData.append('files', f.file);
    });
    
    this.assignmentService.submitAssignment(formData).subscribe({
      next: (res) => {
        console.log(res.message);
        this.selectedFiles.set([]);
        this.links.set([]);
        this.fetchSubmittedAttachments();
        this.changesMade.set(false);
      },
      error: (res) => console.log(`Error submitting assignment: ${res.error}`)
      
    })
  }

  private fetchSubmittedAttachments() {
    this.assignmentService.getSubmittedAttachments(this.assignmentId(), this.enrollmentId(), 'student').subscribe({
      next: (res) => {
        this.submittedAssignment.set(res);
        this.getAssignmentStatus();
        if(res) {
          this.prepareAttachments();
        }
      },
      error: (res) => console.log(`Error fetching submitted attachments: ${res.error}`)
    })
  }

  private prepareAttachments() {
    if(this.submittedAssignment()) {
      this.loadFiles(this.submittedAssignment()?.fileUrls!);
      this.loadLinks(this.submittedAssignment()?.linkUrls!);
    }
  }

  private loadFiles(fileUrls: string[]) {
    if(fileUrls) {
      for(const fileUrl of fileUrls) {
        this.resourceService.getFile(fileUrl).subscribe({
          next: (res) => {
            this.selectedFiles().push(convertBlobToFile(res, fileUrl.substring(fileUrl.lastIndexOf('/') + 1), res.type));
          },
          error: (res) => console.log(`Error loading files: ${res}`)
        })
      }
    }
  }

  private loadLinks(linkUrls: string[]) {
    if(linkUrls) {
      for(const linkUrl of linkUrls) {
        this.linkService.fetchPreview(linkUrl).subscribe({
          next: (res) => {
            this.links().push(res);
          },
          error: (res) => console.log(`Error fetching links: ${res.error}`)
        })
      }
    }
  }

  isDeadlineOver(deadlineStr: string) {
    return new Date() > new Date(deadlineStr);
  }

  private getAssignmentStatus() {
    const status = (this.submittedAssignment()?.fileUrls || this.submittedAssignment()?.linkUrls) ? 'Submitted' : ((this.isDeadlineOver(this.deadline()) ? 'Not Submitted' : 'Pending submission'));
    this.submissionStatusOutput.emit(status);
  }
}
