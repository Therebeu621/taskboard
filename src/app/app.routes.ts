import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login';
import { authGuard } from './core/guards/auth/auth-guard';

export const routes: Routes = [
    { path: 'login', component: LoginComponent },
    {
        path: 'tasks',
        loadComponent: () => import('./features/tasks/task-list/task-list').then(m => m.TaskListComponent),
        canActivate: [authGuard]
    },
    {
        path: 'tasks/new',
        loadComponent: () => import('./features/tasks/task-form/task-form').then(m => m.TaskFormComponent),
        canActivate: [authGuard]
    },
    {
        path: 'tasks/:id/edit',
        loadComponent: () => import('./features/tasks/task-form/task-form').then(m => m.TaskFormComponent),
        canActivate: [authGuard]
    },
    {
        path: 'tasks/:id',
        loadComponent: () => import('./features/tasks/task-details/task-details').then(m => m.TaskDetailsComponent),
        canActivate: [authGuard]
    },
    { path: '', redirectTo: 'tasks', pathMatch: 'full' },
    {
        path: '**',
        loadComponent: () => import('./features/not-found/not-found').then(m => m.NotFoundComponent)
    }
];
