import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { TaskService } from '@services/task.service';
import { CommonModule } from '@angular/common';
import { NgScrollbarModule } from 'ngx-scrollbar';
import { TaskComponent } from '@components/task/task.component';

@Component({
  selector: 'app-progress-page',
  standalone: true,
  imports: [TaskComponent, CommonModule, NgScrollbarModule],
  templateUrl: './progress-page.component.html',
  styleUrls: ['./progress-page.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProgressPageComponent {
  protected readonly queue = inject(TaskService);
}
