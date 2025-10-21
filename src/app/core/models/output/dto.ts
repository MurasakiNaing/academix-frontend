export interface TimetableEntry {
    subject: string;
    teacher: string;
}

export interface TimetableSubjectDto {
    code: string;
    name: string;
}

export interface TimetableTeacherDto {
    id: number,
    name: string
}

export interface FilePreview {
  name: string;
  previewUrl?: string;
  file: File;
}

export interface PreviewLinkDto {
    title: string,
    description: string,
    image: string,
    url: string
}

export interface StudentCheckedOutput {
    id: number,
    isChecked: boolean
}

export interface ExamFeedbackOutput {
    enrollmentId: number,
    feedback: string;
}

export interface ResourceDeteleOutput {
    type: string,
    id: number
}

export interface MaterialDetailsFilePreview {
    url: string,
    type: string,
    fileName: string
}