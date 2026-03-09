import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskFormComponent } from './components/task-form/task-form';
import { FormsModule } from '@angular/forms';
import { TaskListComponent } from './components/task-list/task-list';
import { StatsPanel } from './components/stats-panel/stats-panel';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule, TaskFormComponent, TaskListComponent, StatsPanel],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('task-manager');
}
