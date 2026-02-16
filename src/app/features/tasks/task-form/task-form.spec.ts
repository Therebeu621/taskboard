import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, convertToParamMap, provideRouter, Router } from '@angular/router';
import { of } from 'rxjs';
import { NoopAnimationsModule } from '@angular/platform-browser/animations';
import { MatSnackBar } from '@angular/material/snack-bar';
import { vi } from 'vitest';

import { TaskFormComponent } from './task-form';
import { TaskService } from '../../../core/services/tasks/task';
import { Task } from '../../../core/models/task.model';

describe('TaskFormComponent', () => {
  let fixture: ComponentFixture<TaskFormComponent>;
  let component: TaskFormComponent;
  let taskServiceSpy: {
    getTask: ReturnType<typeof vi.fn>;
    updateTask: ReturnType<typeof vi.fn>;
    createTask: ReturnType<typeof vi.fn>;
  };

  const existingTask: Task = {
    id: 1,
    title: 'Old title',
    description: 'Old desc',
    status: 'Open',
    priority: 'Medium',
    createdAt: '2026-02-16T10:00:00.000Z'
  };

  beforeEach(async () => {
    taskServiceSpy = {
      getTask: vi.fn().mockReturnValue(of(existingTask)),
      updateTask: vi.fn().mockReturnValue(of(existingTask)),
      createTask: vi.fn().mockReturnValue(of(existingTask))
    };

    await TestBed.configureTestingModule({
      imports: [TaskFormComponent, NoopAnimationsModule],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: { paramMap: of(convertToParamMap({ id: '1' })) }
        },
        {
          provide: Router,
          useValue: { navigate: vi.fn() }
        },
        {
          provide: MatSnackBar,
          useValue: { open: vi.fn() }
        },
        { provide: TaskService, useValue: taskServiceSpy as unknown as TaskService }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(TaskFormComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('preserves createdAt when updating an existing task', () => {
    component.taskForm.patchValue({
      title: 'Updated title',
      description: 'Updated desc',
      status: 'Done',
      priority: 'High'
    });

    component.onSubmit();

    expect(taskServiceSpy.updateTask).toHaveBeenCalledTimes(1);
    const payload = taskServiceSpy.updateTask.mock.calls[0][0] as Task;
    expect(payload.id).toBe(1);
    expect(payload.createdAt).toBe(existingTask.createdAt);
  });
});
