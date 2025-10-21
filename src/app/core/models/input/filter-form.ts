export interface ClassFilterForm {
    academicYearId: string;
    gradeId: string;
    curriculumId: string;
    isCurrent: boolean
}

export interface ExamFilterForm {
    status: boolean,
    gradeId: string;
    academicYearId: string;
    curriculumId: string;
    subjectCode: string;
    from: string;
    to: string;
}