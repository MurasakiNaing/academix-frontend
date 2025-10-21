export interface SubjectMetadata {
  code: string;
  name: string;
}

export interface GradeMetadata {
  id: number;
  name: string;
}

export interface AcademicYearMetatadata {
  id: number;
  name: string;
}

export interface ClassMetadata {
  id: number;
  name: string;
}

export interface StudentRegistrationMetadata {
  subjects: SubjectMetadata[];
  grades: GradeMetadata[];
  academicYears: AcademicYearMetatadata[];
  classes: ClassMetadata[];
}

export interface CurriculumMetadata {
  id: number;
  name: string;
}

export interface AddClassMetadata {
  grades: GradeMetadata[];
  academicYears: AcademicYearMetatadata[];
  curriculums: CurriculumMetadata[];
}

export interface AddExamMetadata {
  grades: GradeMetadata[];
  academicYears: AcademicYearMetatadata[];
  curriculums: CurriculumMetadata[];
}

export interface AddSubjectMetadata {
  curriculums: CurriculumMetadata[];
  grades: GradeMetadata[];
}

export interface TeacherMetadata {
  id: number,
  name: string
}