import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { StudentListComponent } from "./students/student-list/student-list.component";
import { StudentRegisterComponent } from "./students/student-register/student-register.component";
import { StudentDetailsComponent } from "./students/student-details/student-details.component";
import { AcademicManagementComponent } from "./academic-management/academic-management.component";
import { GradesComponent } from "./grades/grades.component";
import { SubjectsComponent } from "./subjects/subjects.component";
import { CurriculumComponent } from "./curriculum/curriculum.component";
import { AcademicYearComponent } from "./academic-year/academic-year.component";
import { ClassListComponent } from "./classes/class-list/class-list.component";
import { LayoutComponent } from "./layout/layout.component";
import { DetailsComponent } from "./classes/details/details.component";
import { ExamsComponent } from "./exams/exams.component";
import { ExamDetailsComponent } from "./exams/exam-details/exam-details.component";
import { TeacherListComponent } from "./teachers/teacher-list/teacher-list.component";
import { TeacherRegisterComponent } from "./teachers/teacher-register/teacher-register.component";
import { TeacherDetailsComponent } from "./teachers/teacher-details/teacher-details.component";
import { TimetableComponent } from "./timetable/timetable.component";
import { EnrollmentComponent } from "./students/enrollment/enrollment.component";

export const adminRoutes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full',
            },
            {
                path: 'dashboard',
                component: DashboardComponent,
                pathMatch: 'full'
            },
            {
                path: 'students',
                children: [
                    {
                        path: '',
                        component: StudentListComponent
                    },
                    {
                        path: 'register',
                        component: StudentRegisterComponent
                    },
                    {
                        path: 'enrollment',
                        component: EnrollmentComponent
                    },
                    {
                        path: ':id',
                        component: StudentDetailsComponent
                    }
                ]
            },
            {
                path: 'teachers',
                children: [
                    {
                        path: '',
                        component: TeacherListComponent
                    },
                    {
                        path: 'register',
                        component: TeacherRegisterComponent
                    },
                    {
                        path: ':id',
                        component: TeacherDetailsComponent
                    }
                ]
            },
            {
                path: 'academic-management',
                children: [
                    {
                        path: '',
                        component: AcademicManagementComponent
                    },
                    {
                        path: 'grades',
                        component: GradesComponent
                    },
                    {
                        path: 'subjects',
                        component: SubjectsComponent
                    },
                    {
                        path: 'curriculum',
                        component: CurriculumComponent
                    },
                    {
                        path: 'academic-years',
                        component: AcademicYearComponent
                    },
                    {
                        path: 'classes',
                        children: [
                            {
                                path: '',
                                component: ClassListComponent
                            }, 
                            {
                                path: ':id',
                                children: [
                                    {
                                        path: '',
                                        component: DetailsComponent
                                    },
                                    {
                                        path: 'timetable',
                                        component: TimetableComponent
                                    }
                                ]
                            }
                        ]
                    },
                    {
                        path: 'exams',
                        children: [
                            {
                                path: '',
                                component: ExamsComponent
                            }, 
                            {
                                path: ':id',
                                component: ExamDetailsComponent
                            }
                        ]
                    }
                ]
            }
        ]
    }
]