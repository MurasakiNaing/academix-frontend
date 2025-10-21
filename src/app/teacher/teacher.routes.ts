import { Routes } from "@angular/router";
import { DashboardComponent } from "./dashboard/dashboard.component";
import { LayoutComponent } from "./layout/layout.component";
import { ClassesComponent } from "./classes/classes.component";
import { ClassDetailsComponent } from "./class-details/class-details.component";
import { ExamDetailsComponent } from "./exam-details/exam-details.component";
import { EditMaterialComponent } from "./edit-material/edit-material.component";
import { TimetableComponent } from "./timetable/timetable.component";
import { ResourceDetailsComponent } from "../shared/resource-details/resource-details.component";
import { GradeAssignmentComponent } from "./grade-assignment/grade-assignment.component";


export const teacherRoutes: Routes = [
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
                        path: ':id/assignment/:materialId/grade',
                        component: GradeAssignmentComponent
                    },
                    {
                        path: ':id/:code/:type/:materialId',
                        component: ResourceDetailsComponent
                    },
                    {
                        path: ':id/:code/:type/:materialId/edit',
                        component: EditMaterialComponent
                    }
                ]
            },
            {
                path: 'timetable',
                component: TimetableComponent,
                pathMatch: 'full'
            },
            {
                path: 'exams',
                children: [
                    {
                        path: ':examId/:code/:classId',
                        component: ExamDetailsComponent
                    }
                ]
            }
        ]
    }
]