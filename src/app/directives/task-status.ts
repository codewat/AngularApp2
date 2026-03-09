import { Directive, ElementRef, Input, OnChanges, Renderer2, SimpleChange } from '@angular/core';
import { Priority } from '../models/task.model';
 
@Directive({
  selector: '[appTaskStatus]',
  standalone: true
})
 
 
export class TaskStatus implements OnChanges{
  @Input('appTaskStatusCompleted') completed: boolean = false;
  @Input('appTaskStatusPriority') priority: Priority = 'Low';
 
  constructor(private el: ElementRef, private r: Renderer2) { }
 
  ngOnChanges(_: { [propName: string]: SimpleChange }): void {
    // reset sytles/class first
    this.r.setStyle(this.el.nativeElement, 'text-decoration', this.completed ? 'line-through' : 'none');
    this.r.setStyle(this.el.nativeElement, 'opacity', this .completed ? '0.7' : '1');
    const borderColor = this.priorityColor(this.priority);
    this.r.setStyle(this.el.nativeElement, 'border -left', `4px solid ${borderColor}`);
    this.r.setStyle(this.el.nativeElement, 'padding-left', '0.5rem');
  }
  private priorityColor(p: Priority): string {
    switch (p) {
      case 'High':
        return 'red'; // #e53935
      case 'Medium':
        return 'orange'; // #f6ad55
      case 'Low':
        return 'green'; // #48bb78
      default:
        return 'gray';
    }
  }
 
}
 
 