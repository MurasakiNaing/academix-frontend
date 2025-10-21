import { TimetableSubjectDto, TimetableTeacherDto } from "./dto";
import { AcademicYearMetatadata, ClassMetadata, GradeMetadata, SubjectMetadata } from "./metadata-response";

export interface StudentListDto {
    id: number;
    name: string;
    email: string;
    phone: string;
}

export interface PaginationResponse<T> {
    content: T[];
    pageNo: number;
    pageSize: number;
    totalPages: number;
    count: number;
}

export interface CurrentEnrollmentDto {
    academicYear: string,
    className: string,
    curriculum: string,
    gradeName: string,
    subjects: SubjectMetadata[]
}

export interface PreviousEnrollmentDto {
    academicYear: string,
    className: string,
    curriculum: string,
    gradeName: string
}

export interface StudentDetailsDto {
    id: number;
    name: string;
    dob: string;
    email: string;
    phone: string;
    address: string;
    currentEnrollment: CurrentEnrollmentDto;
    previousEnrollments: PreviousEnrollmentDto[];
    isActive: boolean;
}

export interface GradeListDto {
    id: number;
    name: string;
    classCount: number;
}

export interface SubjectListDto {
    code: string;
    name: string;
    curriculumName: string;
}

export interface CurriculumDto {
    id: number;
    name: string;
}

export interface AcademicYearListDto {
    id: number;
    name: string;
    intakeMonth: number;
    durationInMonths: number;
    isCurrent: boolean;
}

export interface ClassListDto {
    id: number;
    name: string;
    gradeName: number;
    academicYearName: number;
    curriculumName: number;
    isCurrent: boolean;
}

export interface ClassDetailsDto {
    schoolClass: ClassListDto;
    enrolledStudents: StudentListDto[];
    exams: ExamListDto[]
}

export interface ExamListDto {
    id: number;
    name: string;
    subjectCode: string;
    subjectName: string;
    gradeName: string;
    date: Date;
    startTime: string;
}

export interface ExamClassesDto {
    id: number;
    name: string;
    studentCount: number;
}

export interface AdminExamDetailsDto {
    id: number;
    name: string;
    curriculum: string;
    subjectCode: string;
    subjectName: string;
    gradeName: string;
    date: Date;
    startTime: string;
    duration: number;
    examClasses: ExamClassesDto[];
}

export interface TeacherListDto {
    id: number;
    name: string;
    email: string;
    phone: string;
    subjects: string[];
}

export interface TeacherRegistrationResponseDto {
    [grade: string] : {
        [curriculum: string] :  SubjectMetadata[]
    }
}

export interface TimetableClassInfo {
    className: string;
    curriculumName: string;
    academicYear: string;
}

export interface TimetablePeriodDto {
    subject: TimetableSubjectDto;
    classInfo: TimetableClassInfo;
    teacher: TimetableTeacherDto;
    startTime: string;
    endTime: string;
    day: string;
}

export interface PeriodsDto {
    [day: string] : {
        [startTime: string] : TimetablePeriodDto
    }
}

export interface TimetableDto {
    id: number;
    name: string;
    startTime: string;
    endTime: string;
    breakTimeStart: string;
    breakTimeEnd: string;
    periods: PeriodsDto
}

export interface UserClassesDto {
    classId: number
    academicYear: string
    className: string
    subjectCode: string
    subjectName: string
    curriculum: string
}

export interface UpcomingPeroidDto {
    className: string
    academicYear: string
    subject: string
    curriculum: string
    startTime: string
    endTime: string
}

export interface DashboardDto {
    classes: UserClassesDto[]
    upcomingPeriods: UpcomingPeroidDto[]
}

export interface TeacherClassDetails {
    academicYear: string
    className: string
    subjectName: string
    curriculum: string
    classDays: string[]
}

export interface ResourcePreviewDto {
    id: number,
    title: string,
    postedDate: string
}

export interface MaterialPreviewDto {
  id: number;
  title: string;
  type: string;
  topicId: number;
  postedDate: string;
  deadline: string;
}

export interface TopicGroupDto {
  topicId: number;
  topicName: string;
  materials: MaterialPreviewDto[];
}

export interface TopicDto {
    topicId: number,
    topicName: string
}

export interface TeacherClassDetailsStudentDto {
    id: number,
    name: string,
    email: string,
    profileUrl: string
    checked: boolean
}

export interface ExamDetailsDto {
    examId: number;
    title: string;
    grade: string;
    subjectName: string;
    subjectCode: string;
    examDate: string;
    startTime: string;
    duration: number;
}

export interface ExamResultRow {
    enrollmentId: number;
    studentName: string;
    examResultId: number;
    score: number;
    feedback: string;
    changesMade: boolean;
}

export interface TeacherExamDetails {
    examDetails: ExamDetailsDto;
    students: ExamResultRow[];
}

export interface ExamBriefDto {
    examId: number;
    title: string;
}

export interface ExamGradeDto {
    examId: number;
    score: number;
}

export interface StudentGradeDto {
    enrollmentId: number;
    studentName: string;
    grades: ExamGradeDto[]
}

export interface GradeTableDto {
    exams: ExamBriefDto[];
    students: StudentGradeDto[];
}

export interface TeacherClassListDto {
    classId: number
    academicYear: string
    className: string
    subjectCode: string
    subjectName: string
    curriculum: string,
    studentCount: number
}

export interface MaterialDetailsDto {
    id: number,
    title: string,
    type: string,
    topicId: number,
    topicName: string,
    description: string,
    postedDate: string,
    deadline: string,
    fileUrls: string[],
    linkUrls: string[],
    points: number,
    isGraded: boolean
}

export interface StudentAssignmentSubmissionDto {
    id: number,
    enrollmentId: number,
    name: string,
    score: number,
    feedback: string,
    submittedTime: string
}

export interface EnrollmentSubjectPreviewDto {
    isFixedSubjects: boolean,
    subjects: SubjectMetadata[]
}

export interface EnrollmentMetadata {
    grades: GradeMetadata[];
    academicYears: AcademicYearMetatadata[];
    classes: ClassMetadata[];
    subjects: EnrollmentSubjectPreviewDto
}