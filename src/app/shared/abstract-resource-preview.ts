import { signal } from "@angular/core";
import { FilePreview, PreviewLinkDto } from "../core/models/output/dto";
import { LinkPreviewService } from "../core/services/link-preview/link-preview.service";

export abstract class AbstractResourcePreview {

    linkPreviewService: LinkPreviewService;

    selectedFiles = signal<FilePreview[]>([]);
    links = signal<PreviewLinkDto[]>([]);

    changesMade = signal<boolean>(false);

    constructor(linkPreviewService: LinkPreviewService) {
        this.linkPreviewService = linkPreviewService;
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
            this.changesMade.set(true);
            input.value = '';
        }
    }

    removeFile(file: FilePreview): void {
        this.selectedFiles.update(files => files.filter(f => f !== file));
        this.changesMade.set(true);
    }

    handleLinkAdded(link: string) {
        this.linkPreviewService.fetchPreview(link).subscribe({
        next: (res) => {
            const preview = res;
            console.log(preview);
            
            this.links.update(links => [...links, preview])
            this.changesMade.set(true);
        },
        error: (err) => {
            console.log(`Error fetching: ${err}`);
        }
        })
    }

    removeLink(link: PreviewLinkDto) {
        this.links.update(links => links.filter(l => l !== link))
        this.changesMade.set(true);
    }

    uploadMaterialFileClicked() {
        const fileInput = document.getElementById('resourceFileInput');
        fileInput?.click();
    }

    uploadAssignmentFileClicked() {
        const fileInput = document.getElementById('assignmentFileInput');
        fileInput?.click();
    }

}