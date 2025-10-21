import { Component, input, OnInit, output } from '@angular/core';
import { IconsModule } from '../../icons/icons.module';
import { FilePreview, PreviewLinkDto } from '../../core/models/output/dto';
import { DecimalPipe } from '@angular/common';
import { getFileIcon } from '../utils';

@Component({
  selector: 'app-resource-preview',
  imports: [IconsModule, DecimalPipe],
  templateUrl: './resource-preview.component.html',
  styleUrl: './resource-preview.component.css'
})
export class ResourcePreviewComponent {
  // Input
  files = input.required<FilePreview[]>();
  links = input.required<PreviewLinkDto[]>();
  role = input.required<'student' | 'teacher'>();

  // Output
  fileRemoveEvent = output<FilePreview>();
  linkRemoveEvent = output<PreviewLinkDto>();

  getFileIcons(type: string) {
    return getFileIcon(type);
  }

  removeFile(file: FilePreview) {
    this.fileRemoveEvent.emit(file);
  }

  removeLink(link: PreviewLinkDto) {
    this.linkRemoveEvent.emit(link);
  }

}
