import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth.guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    { path: '', redirectTo: 'login', pathMatch: 'full' },

    {path: 'student', loadChildren: () => import('./student/student.routes').then(m => m.studentRoutes), canActivate: [authGuard]},
    {path: 'teacher', loadChildren: () => import('./teacher/teacher.routes').then(m => m.teacherRoutes), canActivate: [authGuard]},
    {path: 'admin', loadChildren: () => import('./admin/admin.routes').then(m => m.adminRoutes), canActivate: [authGuard], canActivateChild: [authGuard]},
];
