import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { TaskService } from '../../../core/services/tasks/task';
import { Task, TaskPriority, TaskStatus } from '../../../core/models/task.model';

@Component({
  selector: 'app-task-form',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    RouterModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatSnackBarModule
  ],
  templateUrl: './task-form.html',
  styleUrl: './task-form.scss'
})
export class TaskFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private taskService = inject(TaskService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private snackBar = inject(MatSnackBar);

  private loadedTask: Task | null = null;

  taskForm = this.fb.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    status: ['Open' as TaskStatus, Validators.required],
    priority: ['Medium' as TaskPriority, Validators.required]
  });

  isEditMode = false;
  taskId: number | null = null;
  isLoading = false;

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.isEditMode = true;
        this.taskId = +id;
        this.loadTask(this.taskId);
      }
    });
  }

  loadTask(id: number) {
    this.isLoading = true;
    this.taskService.getTask(id).subscribe({
      next: (task) => {
        this.loadedTask = task;
        this.taskForm.patchValue({
          title: task.title,
          description: task.description,
          status: task.status,
          priority: task.priority
        });
        this.isLoading = false;
      },
      error: () => {
        this.showError('Erreur lors du chargement de la tache');
        this.isLoading = false;
        this.router.navigate(['/tasks']);
      }
    });
  }

  onSubmit() {
    if (this.taskForm.valid) {
      this.isLoading = true;
      const formValue = this.taskForm.value;
      const taskData = {
        title: formValue.title!,
        description: formValue.description || '',
        status: formValue.status as TaskStatus,
        priority: formValue.priority as TaskPriority
      };

      if (this.isEditMode && this.taskId) {
        if (!this.loadedTask) {
          this.showError('Impossible de mettre a jour la tache');
          this.isLoading = false;
          return;
        }

        const updatedTask: Task = {
          ...taskData,
          id: this.taskId,
          createdAt: this.loadedTask.createdAt
        };

        this.taskService.updateTask(updatedTask).subscribe({
          next: () => {
            this.showSuccess('Tache mise a jour avec succes');
            this.router.navigate(['/tasks']);
          },
          error: () => {
            this.showError('Erreur lors de la mise a jour');
            this.isLoading = false;
          }
        });
      } else {
        this.taskService.createTask(taskData).subscribe({
          next: () => {
            this.showSuccess('Tache creee avec succes');
            this.router.navigate(['/tasks']);
          },
          error: () => {
            this.showError('Erreur lors de la creation');
            this.isLoading = false;
          }
        });
      }
    }
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Fermer', { duration: 3000 });
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Fermer', { duration: 3000, panelClass: ['error-snackbar'] });
  }
}
