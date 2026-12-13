import { Component, inject, ChangeDetectionStrategy } from '@angular/core';
import { DatePipe, TitleCasePipe } from '@angular/common';
import { MatSelectModule } from '@angular/material/select';
import { MatFormFieldModule } from '@angular/material/form-field';
import { TaskService } from '@services/task.service';

@Component({
  selector: 'app-top-sidebar',
  standalone: true,
  imports: [MatFormFieldModule, MatSelectModule, DatePipe, TitleCasePipe],
  templateUrl: './top-sidebar.component.html',
  styleUrls: ['./top-sidebar.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TopSidebarComponent {
  protected readonly filters = inject(TaskService);
  protected readonly today = new Date();
  protected readonly names: Record<string, string> = {
    analitics: 'Аналитика',
    design: 'Дизайн',
    dev: 'Разработка',
    'dev-back': 'Бэкенд',
    'error-critical': 'Критическая ошибка',
    'error-nonimportant': 'Некритичная ошибка',
    qa: 'Тестирование',
  };
}
