import { Component, inject, signal, ChangeDetectionStrategy } from '@angular/core';
import { TaskService } from '@services/task.service';
import { TaskComponent } from '@components/task/task.component';

@Component({
  selector: 'app-agreed',
  standalone: true,
  imports: [TaskComponent],
  templateUrl: './agreed.component.html',
  styleUrls: ['./agreed.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AgreedComponent {
  protected readonly tasks = inject(TaskService).filtered;
  protected readonly expanded = signal(true);
  protected toggle(): void {
    this.expanded.update(value => !value);
  }
}
