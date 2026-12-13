import { Component, Input, ChangeDetectionStrategy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Task } from '@models/task.model';

@Component({
  selector: 'app-task',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './task.component.html',
  styleUrls: ['./task.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TaskComponent {
  protected readonly pathImages = 'assets/images/';
  readonly buttonTypes = ['red', 'blue', 'green'] as const;

  @Input({ required: true }) taskData!: Task;

  getProductTypeText(type?: string): string {
    switch (type) {
      case 'ios':
        return 'iOS';
      case 'android':
        return 'Android';
      case 'backend':
        return 'BackEnd';
      case 'iosload':
        return 'iOS';
      case 'webapp':
        return 'WebApp';
      case 'website':
        return 'WebSite';
      default:
        return 'WebSite';
    }
  }
}
