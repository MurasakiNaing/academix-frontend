import { AfterViewInit, Component, input, output, signal } from '@angular/core';
import { IconsModule } from '../../../../../icons/icons.module';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { AddAssignmentForm, AddResourceForm } from '../../../../../core/models/input/register-form';
import { FilePreview, PreviewLinkDto } from '../../../../../core/models/output/dto';
import { LinkPreviewService } from '../../../../../core/services/link-preview/link-preview.service';
import { ResourceService } from '../../../../../core/services/resource/resource.service';
import Modal from 'flowbite/lib/esm/components/modal';
import { ResourcePreviewComponent } from '../../../../../shared/resource-preview/resource-preview.component';
import { whiteSpaceValidator } from '../../../../../shared/custom-validators';
import { AssignmentService } from '../../../../../core/services/assignment/assignment.service';
import { TopicDto } from '../../../../../core/models/output/response-dto';
import { AddLinkModalComponent } from '../../../../../shared/add-link-modal/add-link-modal.component';

@Component({
  selector: 'app-add-resource-modal',
  imports: [IconsModule, ReactiveFormsModule, ResourcePreviewComponent, AddLinkModalComponent],
  templateUrl: './add-resource-modal.component.html',
  styleUrl: './add-resource-modal.component.css'
})
export class AddResourceModalComponent implements AfterViewInit {

  // Modals
  modalEl!: HTMLElement | null;
  modal!: Modal;

  // Input
  type = input.required<string>();
  classId = input.required<number>();
  subjectCode = input.required<string>();
  topics = input.required<TopicDto[]>();

  // Output
  resourceAdded = output<void>();

  // Form Groups
  uploadMaterialForm: FormGroup = new FormGroup({
    title: new FormControl('', { validators: [Validators.required, whiteSpaceValidator] }),
    description: new FormControl(''),
    uploadType: new FormControl(''),
    topicId: new FormControl(null)
  })

  uploadAssignmentForm: FormGroup = new FormGroup({
    title: new FormControl('', { validators: [Validators.required] }),
    description: new FormControl('', { validators: [Validators.required] }),
    points: new FormControl(''),
    deadline: new FormControl(''),
    uploadType: new FormControl(''),
    topicId: new FormControl(null)
  });

  // Signals
  selectedFiles = signal<FilePreview[]>([])
  links = signal<PreviewLinkDto[]>([]);

  constructor(private resourceService: ResourceService, private linkPreviewService: LinkPreviewService, private assignmentService: AssignmentService) {}
  
  ngAfterViewInit(): void {
    this.modalEl = document.getElementById(`modal-${this.type()}`);
    this.modal = new Modal(this.modalEl);
  }

  uploadMaterial() {
    if(this.uploadMaterialForm.valid) {
      const form: AddResourceForm = this.uploadMaterialForm.value;
      form.schoolClassId = this.classId();
      form.subjectCode = this.subjectCode();
      form.uploadType = 'NormalUpload';
      form.linkUrls = this.links().map(link => link.url);
      const formData = new FormData();
      formData.append('form', new Blob([JSON.stringify(form)], { type: 'application/json' }));
      this.selectedFiles().forEach(f => {
        formData.append('files', f.file);
        console.log(f.file);
        
      });
      
      this.resourceService.saveResource(formData).subscribe({
        next: (res) => {
          console.log(res);
          this.modalClose();
          this.resetUploadForm();
          this.resourceAdded.emit();
        },
        error: (err) => {
          console.log(err);          
        }
      })
    }
  }

  uploadAssignment() {
    if(this.uploadAssignmentForm.valid) {
      const form: AddAssignmentForm = this.uploadAssignmentForm.value;
      form.schoolClassId = this.classId();
      form.subjectCode = this.subjectCode();
      form.uploadType = 'Assignment'
      form.linkUrls = this.links().map(link => link.url);
      const formData = new FormData();
      formData.append('form', new Blob([JSON.stringify(form)], { type: 'application/json' }));
        this.selectedFiles().forEach(f => {
        formData.append('files', f.file);
      });
      this.assignmentService.saveAssignment(formData).subscribe({
        next: (res) => {
          console.log(res);
          this.modalClose();
          this.resetUploadForm();
          this.resourceAdded.emit();
        },
        error: (res) => {
          console.log(`Error uploading assignment ${res.error.message}`);
        }
      });
    }
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files) {      
      Array.from(input.files).forEach(file => {
        const alreadyExists = this.selectedFiles().some(
          f => f.name === file.name
        );
        if (alreadyExists) return;

        const fileData: FilePreview = {
          name: file.name,
          file: file
        };

        if (file.type.startsWith('image/')) {
          const reader = new FileReader();
          reader.onload = () => {
            fileData.previewUrl = reader.result as string;
            this.selectedFiles.update(files => [...files, fileData]);
          };
          reader.readAsDataURL(file);
        } else {
          this.selectedFiles.update(files => [...files, fileData]);
        }
      });

      input.value = '';
    }
  }

  removeFile(file: FilePreview): void {
    this.selectedFiles.update(files => files.filter(f => f !== file));
  }

  handleLinkAdded(link: string) {
    this.linkPreviewService.fetchPreview(link).subscribe({
      next: (res) => {
        const preview = res;
        this.links.update(links => [...links, preview])
      },
      error: (err) => {
        console.log(`Error fetching: ${err}`);
      }
    })
  }

  removeLink(link: PreviewLinkDto) {
    this.links.update(links => links.filter(l => l !== link))
  }

  uploadMaterialFileClicked() {
    const fileInput = document.getElementById('resourceFileInput');
    fileInput?.click();
  }

  uploadAssignmentClicked() {
    const fileInput = document.getElementById('assignmentFileInput');
    fileInput?.click();
  }

  openModal() {
    this.modal.show();
  }

  modalClose() {
    this.resetUploadForm();
    this.modal.hide();
  }

  private resetUploadForm() {
    this.uploadMaterialForm.reset({topicId: null});
    this.selectedFiles.set([]);
    this.links.set([]);
    if(this.type() === 'material') {
      const fileInput = document.getElementById('resourceFileInput') as HTMLInputElement
      fileInput.value = '';
    } else {
      const fileInput = document.getElementById('assignmentFileInput') as HTMLInputElement
      fileInput.value = '';
    }
  }
}
