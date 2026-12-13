import { computed, Injectable, signal } from '@angular/core';
import { tasks } from '@pages/agreed/task-data';
import { Task } from '@models/task.model';

type TaskInput = Omit<Task, 'productIcon'> & { productIcon: string | number };

@Injectable({ providedIn: 'root' })
export class TaskService {
  private readonly items = signal(this.normalize(tasks));
  readonly product = signal('');
  readonly category = signal('');

  readonly products = computed(() => {
    const byName = new Map(this.items().map(task => [task.textProductIcon, task.productIcon]));
    return Array.from(byName, ([name, icon]) => ({ name, icon }));
  });

  readonly categories = computed(() =>
    Array.from(new Set(this.items().map(task => task.typeIcon)))
  );

  readonly filtered = computed(() => {
    const product = this.product();
    const category = this.category();
    return this.items().filter(task =>
      (!product || task.textProductIcon === product) &&
      (!category || task.typeIcon === category)
    );
  });

  // Preserve the work queue when a filter hides the active task.
  readonly active = computed(() => this.filtered().filter(t => t.stateIcon === 'execution'));
  readonly paused = computed(() => this.filtered().filter(t =>
    t.stateIcon !== 'execution' && t.stateIcon !== 'done'
  ));

  setTasks(input: TaskInput[]): void {
    this.items.set(this.normalize(input));
    if (!this.products().some(p => p.name === this.product())) this.product.set('');
    if (!this.categories().includes(this.category())) this.category.set('');
  }

  private normalize(input: TaskInput[]): Task[] {
    return input.map(task => ({ ...task, productIcon: String(task.productIcon) }));
  }
}
