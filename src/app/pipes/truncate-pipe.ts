import { Pipe, PipeTransform } from '@angular/core';
 
@Pipe({
  name: 'truncate', standalone: true
})
 
export class TruncatePipe implements PipeTransform {
 
  transform(value: string | null | undefined, limit = 120, trail = '...'): string {
  if (!value) return ''; // handles null, undefined,  empty string
  return value.length > limit ? value.slice(0, limit).trimEnd() + trail : value;
}
 
}