import { Component, inject, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { TaskService } from '../../services/task';
import { TruncatePipe } from '../../pipes/truncate-pipe';
import { map, combineLatest, BehaviorSubject } from 'rxjs';

@Component({
  selector: 'app-task-list',
  standalone: true,
  imports: [CommonModule, TruncatePipe],
  templateUrl: './task-list.html',
})
export class TaskListComponent {
  private taskService = inject(TaskService);
  
  // create filter state
  filter$ = new BehaviorSubject<string>('all');

  // filtered list
  filteredTasks$ = combineLatest([
    this.taskService.tasks$, // all task from service
    this.filter$             // chosen from dropdown
  ]).pipe(
    map(([tasks, filter]) => {
      const today = new Date().setHours(0,0,0,0);
      
      if (filter === 'active') return tasks.filter(t => !t.completed);
      if (filter === 'completed') return tasks.filter(t => t.completed);
      if (filter === 'overdue') {
        return tasks.filter(t => {
          const dueDate = t.dueDate ? new Date(t.dueDate).getTime() : null;
          return !t.completed && dueDate && dueDate < today;
        });
      }
      return tasks; // 'all'
    })
  );
toggleComplete(task: any) {
  this.taskService.toggleCompleted(task.id);
  }
  // Function change filter
  changeFilter(event: Event) {
    const value = (event.target as HTMLSelectElement).value;
    this.filter$.next(value);
  }
  
}

