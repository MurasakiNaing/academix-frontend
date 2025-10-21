import { AfterViewInit, Component, OnInit, signal, ViewChild } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { ResourceService } from '../../core/services/resource/resource.service';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { MaterialDetailsDto } from '../../core/models/output/response-dto';
import { MaterialDetailsFilePreview, PreviewLinkDto } from '../../core/models/output/dto';
import { DatePipe } from '@angular/common';
import { LinkPreviewService } from '../../core/services/link-preview/link-preview.service';
import { extractFileName, getFileIcon } from '../../shared/utils';
import { Dropdown } from 'flowbite';
import { AuthService } from '../../core/services/auth/auth.service';
import { AssignmentUploadComponent } from '../../student/assignment-upload/assignment-upload.component';
import { EnrollmentService } from '../../core/services/enrollment/enrollment.service';

@Component({
  selector: 'app-resource-details',
  imports: [IconsModule, DatePipe, RouterLink, AssignmentUploadComponent],
  templateUrl: './resource-details.component.html',
  styleUrl: './resource-details.component.css'
})
export class ResourceDetailsComponent implements OnInit, AfterViewInit {

  type!: string;
  materialId!: number;
  classId!: number;
  role!: string;
  enrollmentId!: number;

  dropdown!: Dropdown;

  submissionStatus = signal<String>('');
  
  materialDetails = signal<MaterialDetailsDto | null>(null);
  fileUrls = signal<MaterialDetailsFilePreview[]>([]);
  linkPreviews = signal<PreviewLinkDto[]>([]);

  constructor(private resourceService: ResourceService, private linkService: LinkPreviewService, private authService: AuthService,
     private enrollmentService: EnrollmentService, private route: ActivatedRoute) {}
  
  ngAfterViewInit(): void {
    if(this.role === 'teacher') {
      const triggerEl = document.getElementById('moreOptionBtn');
      const dropdownEl = document.getElementById('moreOptionDropdown');
  
      if (triggerEl && dropdownEl) {
        this.dropdown = new Dropdown(dropdownEl, triggerEl);
      }
    }
  }
  
  ngOnInit(): void {
    const token = localStorage.getItem('token');
    this.role = this.authService.extractRole(token!);
    this.type = this.route.snapshot.paramMap.get('type')!;
    this.classId = Number(this.route.snapshot.paramMap.get('id'));
    this.materialId = Number(this.route.snapshot.paramMap.get('materialId'));
    this.getEnrollmentId();
    this.loadDetails();
  }

  prepareFileName(rawFileName: string) {
    return extractFileName(rawFileName);
  }

  isImage(type: string) {
    return type.startsWith('image/');
  }

  getFileIcon(type: string) {
    return getFileIcon(type);
  }

  delete() {
    if(this.role === 'teacher') {
      this.resourceService.deleteMaterial(this.materialId, this.type).subscribe({
        next: (res) => {
          console.log(res.message);
        },
        error: (res) => console.log(`Error deleting resource: ${res.message}`)
        
      })
    }
  }

  getSubmissionStatus(status: string) {
    this.submissionStatus.set(status);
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
    this.resourceService.getMaterialDetails(this.type, this.materialId).subscribe({
      next: (res) => {
        console.log(res);
        this.materialDetails.set(res);
        this.loadFiles();
        this.fetchLinks();
      },
      error: (res) => console.log(`Error fetching material details: ${res}`)
    })
  }

  private getEnrollmentId() {
    if(this.role === 'student') {
      this.enrollmentService.getStudentEnrollmentId(this.classId).subscribe({
        next: (res) => {
          console.log(res);
          
          this.enrollmentId = res;
        },
        error: (res) => console.log(`Error fetching enrollment ID: ${res.error}`)
      })
    }
  }

  private fetchLinks() {
    if(this.materialDetails()?.linkUrls) {
      for(const link of this.materialDetails()?.linkUrls!) {
        this.linkService.fetchPreview(link).subscribe({
          next: (res) => {
            this.linkPreviews().push(res);
          },
          error: (res) => console.log(`Error fetching link preview: ${res}`)
        })
      }
    }
  }

}

