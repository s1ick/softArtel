import { Injectable, signal } from '@angular/core';
import { tasks } from '@pages/agreed/task-data';
import { Task } from '@models/task.model';

type TaskInput = Omit<Task, 'productIcon'> & { productIcon: string | number };

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly items = signal<Task[]>(this.normalize(tasks));

  get tasks(): Task[] {
    return this.items();
  }

  setTasks(input: TaskInput[]): void {
    this.items.set(this.normalize(input));
  }

  private normalize(input: TaskInput[]): Task[] {
    return input.map(task => ({ ...task, productIcon: String(task.productIcon) }));
  }
}
