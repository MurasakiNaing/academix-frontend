export interface ClassScheduleDto {
    day: string,
    startTime: string,
    endTime: string
}

export interface StudentClassDetailsDto {
    subjectName: string,
    subjectCode: string,
    teacherName: string,
    schedule: ClassScheduleDto[]
}

export interface AssignmentSubmissionAttachmentsDto {
    id: number,
    fileUrls: string[],
    linkUrls: string[]
}

export interface SubmissionDetailsDto {
    assignmentName: string,
    name: string,
    total: number,
    score: number,
    feedback: string,
    deadline: string,
    submittedTime: string,
    gradedTime: string,
    fileUrls: string[],
    linkUrls: string[]
}