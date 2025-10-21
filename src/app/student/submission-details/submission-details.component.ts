import { Component, OnInit, signal } from '@angular/core';
import { SubmissionService } from '../../core/services/submission/submission.service';
import { ActivatedRoute } from '@angular/router';
import { SubmissionDetailsDto } from '../../core/models/output/student-response-dto';
import { IconsModule } from '../../icons/icons.module';
import { DatePipe } from '@angular/common';
import { MaterialDetailsFilePreview } from '../../core/models/output/dto';
import { ResourceService } from '../../core/services/resource/resource.service';
import { extractFileName, getFileIcon } from '../../shared/utils';

@Component({
  selector: 'app-submission-details',
  imports: [IconsModule, DatePipe],
  templateUrl: './submission-details.component.html',
  styleUrl: './submission-details.component.css'
})
export class SubmissionDetailsComponent implements OnInit {

  assignmentId!: number;
  enrollmentId!: number;

  submissionDetails = signal<SubmissionDetailsDto | undefined>(undefined);
  fileUrls = signal<MaterialDetailsFilePreview[]>([]);

  constructor(private submissionService: SubmissionService, private resourceService: ResourceService, private route: ActivatedRoute) {}
  
  ngOnInit(): void {
    this.assignmentId = Number(this.route.snapshot.paramMap.get('assignmentId'));
    this.enrollmentId = Number(this.route.snapshot.paramMap.get('enrollmentId'));
    this.loadDetails();
  }

  prepareFileName(rawFileName: string) {
    return extractFileName(rawFileName);
  }
  
  getFileIcon(type: string) {
    return getFileIcon(type);
  }

  private loadDetails() {
    this.submissionService.getSubmissionDetails(this.assignmentId, this.enrollmentId).subscribe({
      next: (res) => {
        console.log(res);
        this.submissionDetails.set(res);
        this.loadFiles();
      },
      error: (res) => console.log(`Error fetching submission details: ${res.message}`)
      
    })
  }

  private loadFiles() {
    if(this.submissionDetails()?.fileUrls) {
      for(const fileUrl of this.submissionDetails()?.fileUrls!) {
        this.resourceService.getFile(fileUrl).subscribe({
          next: (res) => {
            this.fileUrls().push({url: URL.createObjectURL(res), type: res.type, fileName: fileUrl.substring(fileUrl.lastIndexOf('/') + 1)});
          },
          error: (res) => console.log(`Error loading files: ${res}`)
        })
      }
    }
  }

}
