import { MatSnackBar } from "@angular/material/snack-bar";
import { FilePreview } from "../core/models/output/dto";

export function formatTime(timeStr: string): string {
    const [hourStr, minute] = timeStr.split(':');
    let hour = Number(hourStr);
    const ampm = hour >= 12 ? 'PM' : 'AM';
    hour = hour % 12 || 12;
    return `${hour}:${minute} ${ampm}`;
}

export function extractFileName(rawFileName: string) {
    const underscoreLastIndex = rawFileName.lastIndexOf('_');
    const beforeUuid = rawFileName.substring(0, underscoreLastIndex);
    const lastDotIndex = rawFileName.lastIndexOf('.');
    const extension = rawFileName.substring(lastDotIndex);

    return beforeUuid + extension;
}

export function convertBlobToFile(blob: Blob, fileName: string, mimeType: string) : FilePreview {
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

export function getFileIcon(type: string) {
  if (type.includes('wordprocessingml')) return 'assets/icons/word.svg';
  if (type.includes('spreadsheetml')) return 'assets/icons/excel.svg';
  if (type.includes('presentationml')) return 'assets/icons/ppt.svg';
  if (type.includes('pdf')) return 'assets/icons/pdf.svg';
  if (type.includes('image')) return 'assets/icons/image.svg';
  if (type.includes('msaccess')) return 'assets/icons/access.svg';

  return 'assets/icons/file.svg';
}

export function showSnackBar(snackBar: MatSnackBar, message: string) {
  snackBar.open(message, 'Close', {
    horizontalPosition: 'right',
    verticalPosition: 'top',
    duration: 3000
  });
}