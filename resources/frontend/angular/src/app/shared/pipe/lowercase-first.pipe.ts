import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowercaseFirst',
  standalone: true
})
export class LowercaseFirstPipe implements PipeTransform {

  transform(value: string): string {
    if (!value) return value;
    return value.charAt(0).toLowerCase() + value.slice(1);
  }

}
