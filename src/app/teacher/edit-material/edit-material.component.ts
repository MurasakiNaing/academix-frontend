import { Component, OnInit, signal, WritableSignal } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { IconsModule } from '../../icons/icons.module';
import { ActivatedRoute, Router } from '@angular/router';
import { LinkPreviewService } from '../../core/services/link-preview/link-preview.service';
import { ResourceService } from '../../core/services/resource/resource.service';
import { MaterialDetailsDto, TopicDto } from '../../core/models/output/response-dto';
import { whiteSpaceValidator } from '../../shared/custom-validators';
import { TopicService } from '../../core/services/topic/topic.service';
import { FilePreview } from '../../core/models/output/dto';
import { ResourcePreviewComponent } from '../../shared/resource-preview/resource-preview.component';
import { AbstractResourcePreview } from '../../shared/abstract-resource-preview';
import { AddAssignmentForm, AddResourceForm } from '../../core/models/input/register-form';
import { AssignmentService } from '../../core/services/assignment/assignment.service';
import { AddLinkModalComponent } from '../../shared/add-link-modal/add-link-modal.component';

@Component({
  selector: 'app-edit-material',
  imports: [ReactiveFormsModule, IconsModule, ResourcePreviewComponent, AddLinkModalComponent],
  templateUrl: './edit-material.component.html',
  styleUrl: './edit-material.component.css'
})
export class EditMaterialComponent extends AbstractResourcePreview implements OnInit  {

  // signals
  classId = signal<number>(0);
  subjectCode = signal<string>('');
  type = signal<string>('');
  materialId = signal<number>(0);
  materialDetails = signal<MaterialDetailsDto | null>(null);
  topics = signal<TopicDto[]>([]);

  editResourceForm: FormGroup = new FormGroup({
    title: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    description: new FormControl(''),
    uploadType: new FormControl(''),
    topicId: new FormControl(null)
  })

  editAssignmentForm: FormGroup = new FormGroup({
    title: new FormControl('', { validators: [Validators.required] }),
    description: new FormControl('', { validators: [Validators.required] }),
    points: new FormControl(''),
    deadline: new FormControl(''),
    uploadType: new FormControl(''),
    topicId: new FormControl(null)
  });

  constructor(private resourceService: ResourceService, private linkService: LinkPreviewService, private topicService: TopicService,
     private assignmentService: AssignmentService, private route: ActivatedRoute, private router: Router) {
    super(linkService);
  }
  
  ngOnInit(): void {
    this.classId.set(Number(this.route.snapshot.paramMap.get('id')));
    this.subjectCode.set(this.route.snapshot.paramMap.get('code')!);
    this.type.set(this.route.snapshot.paramMap.get('type')!);
    this.materialId.set(Number(this.route.snapshot.paramMap.get('materialId')));
    this.loadDetails();
    this.loadTopics();
  }

  saveResource() {
    if(this.editResourceForm.valid) {
      const form: AddResourceForm = this.editResourceForm.value;
      form.id = this.materialId();
      form.schoolClassId = this.classId();
      form.subjectCode = this.subjectCode();
      form.uploadType = 'NormalUpload';
      form.linkUrls = this.links().map(link => link.url);
      const formData = new FormData();
      formData.append('form', new Blob([JSON.stringify(form)], { type: 'application/json' }));
      this.selectedFiles().forEach(f => {
        formData.append('files', f.file);
      });
      
      this.resourceService.saveResource(formData).subscribe({
        next: (res) => {
          console.log(res);
          this.handleSaveSuccess();
        },
        error: (err) => {
          console.log(err);          
        }
      })
    }
  }

  saveAssignment() {
    if(this.editAssignmentForm.valid) {
      const form: AddAssignmentForm = this.editAssignmentForm.value;
      form.id = this.materialId();
      form.schoolClassId = this.classId();
      form.subjectCode = this.subjectCode();
      form.uploadType = 'Assignment';
      form.linkUrls = this.links().map(link => link.url);
      const formData = new FormData();
      formData.append('form', new Blob([JSON.stringify(form)], { type: 'application/json' }));
        this.selectedFiles().forEach(f => {
        formData.append('files', f.file);
      });
      this.assignmentService.saveAssignment(formData).subscribe({
        next: (res) => {
          console.log(res);
          this.handleSaveSuccess();
        },
        error: (res) => {
          console.log(`Error uploading assignment ${res.error.message}`);
        }
      });
    }
  }

  private convertBlobToFile(blob: Blob, fileName: string, mimeType: string) : FilePreview {
    const file = new File([blob], fileName, {
      type: mimeType || blob.type,
      lastModified: Date.now(),
    });
    return {
      name: fileName,
      previewUrl: URL.createObjectURL(blob),
      file: file
    }
  }

  private loadDetails() {
    this.resourceService.getMaterialDetails(this.type(), this.materialId()).subscribe({
      next: (res) => {
        console.log(res);
        this.materialDetails.set(res);
        this.patchValues(this.type());
        this.loadFiles(res.fileUrls);
        this.loadLinks(res.linkUrls);
      },
      error: (res) => console.log(`Error fetching material details: ${res}`)
    })
  }

  private loadFiles(fileUrls: string[]) {
    if(fileUrls) {
      for(const fileUrl of fileUrls) {
        this.resourceService.getFile(fileUrl).subscribe({
          next: (res) => {
            this.selectedFiles().push(this.convertBlobToFile(res, fileUrl.substring(fileUrl.lastIndexOf('/') + 1), res.type));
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
  
  private loadTopics() {
    this.topicService.getTopics('teacher', this.classId(), this.subjectCode()).subscribe({
      next: (res) => this.topics.set(res),
      error: (res) => console.log(`Error fetching topics: ${res.error}`)
    })
  }

  private patchValues(type: string) {
    const materialDetails = this.materialDetails()!;
    if(type === 'resource') {
      this.editResourceForm.patchValue({ topicId: materialDetails.topicId , title: materialDetails.title, description: materialDetails.description })
    } else if(type === 'assignment') {
      this.editAssignmentForm.patchValue(
      { 
        topicId: materialDetails.topicId , title: materialDetails.title, description: materialDetails.description, 
        points: materialDetails.points, deadline: materialDetails.deadline
      })
    }
  }

  handleSaveSuccess() {
    this.router.navigate(['/teacher/classes/', this.classId(), this.subjectCode(), this.type(), this.materialId()])
  }

}
