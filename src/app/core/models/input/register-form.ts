export interface RegisterStudentForm {
    name: string;
    email: string;
    dob: string;
    phone: string;
    address: string;
    curriculumId: number;
    academicYear: number;
    grade: number;
    classId: number;
    subjectCodes: string[];
}

export interface RegisterTeacherForm {
    name: string;
    dob: string;
    email: string;
    phone: string;
    subjectCodes: string[];
}

export interface RegisterSubjectForm {
    code: string;
    name: string;
    curriculumId: number;
}

export interface AddAcademicYearForm {
    name: string;
    intakeMonth: number;
    durationInMonths: number;
}

export interface AddClassForm {
    name: string;
    gradeId: number;
    academicYearId: number;
    curriculumId: number;
}

export interface AddExamForm {
    subjectCode: string;
    academicYearId: number;
    gradeId: number;
    date: Date
    startTime: string;
    duration: number;
}

export interface CreateTimetableForm {
    id: number;
    startTime: string;
    endTime: string;
    breakTimeStart: string;
    breakTimeEnd: string;

}

export interface AddPeriodForm {
    subjectCode: string;
    teacherId: number;
    startTime: string;
    endTime: string;
    dayOfWeek: string;
}

export interface UpdateTimetableForm {
    id: number;
    periods: AddPeriodForm[];
}

export interface AddResourceForm {
    id: number
    title: string
    description: string
    subjectCode: string
    schoolClassId: number
    linkUrls: string[]
    topicId: number
    uploadType: string
}

export interface AddAssignmentForm {
    id: number
    title: string
    description: string
    points: number
    subjectCode: string
    schoolClassId: number
    linkUrls: string[]
    topicId: number
    uploadType: string
    deadline: string
}

export interface CreateTopicForm {
    topicName: string
    schoolClassId: number
    subjectCode: string
}

export interface StudentExamResult {
    enrollmentId: number;
    examResultId: number;
    score: number;
    feedback: string;
}

export interface AddExamResultForm {
    examId: number;
    results: StudentExamResult[];
}

export interface AssignmentSubmissionForm {
    id: number | null,
    assignmentId: number,
    enrollmentId: number,
    urlLinks: string[],
    uploadType: string
}

export interface GradeAssignmentForm {
    submissionId: number,
    enrollmentId: number,
    assignmentId: number,
    score: number,
    feedback: string
}