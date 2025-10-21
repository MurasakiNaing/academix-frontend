import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { SubjectListComponent } from "./subject-list/subject-list.component";
import { TimetableComponent } from "./timetable/timetable.component";
import { ScheduleComponent } from "./schedule/schedule.component";
import { ExamComponent } from "./exam/exam.component";
import { LayoutComponent } from "./layout/layout.component";
import { ClassesComponent } from "./classes/classes.component";
import { ClassDetailsComponent } from "./class-details/class-details.component";
import { ResourceDetailsComponent } from "../shared/resource-details/resource-details.component";
import { SubmissionDetailsComponent } from "./submission-details/submission-details.component";


export const studentRoutes: Routes = [
    {
        path: '',
        component: LayoutComponent,
        children: [
            {
                path: '',
                redirectTo: 'dashboard',
                pathMatch: 'full'
            },
            {
                path: 'dashboard',
                component: DashboardComponent,
                pathMatch: 'full'
            },
            {
                path: 'classes',
                children: [
                    {
                        path: '',
                        component: ClassesComponent
                    },
                    {
                        path: ':id/:code',
                        component: ClassDetailsComponent
                    },
                    {
                        path: ':id/:code/:type/:materialId',
                        component: ResourceDetailsComponent
                    }
                ]
            },
            {
                path: 'assignment/:assignmentId/submission/:enrollmentId',
                component: SubmissionDetailsComponent
            },
            {
                path: 'schedule',
                component: ScheduleComponent
            },
            {
                path: 'exams',
                component: ExamComponent
            },
            {
                path: 'subjects',
                component: SubjectListComponent
            },
            {
                path: 'timetable',
                component: TimetableComponent
            }
        ]
    }
]