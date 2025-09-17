import { Pipe, PipeTransform } from '@angular/core';

@Pipe({ name: 'customerTitleCase' })
export class CustomerTitleCasePipe implements PipeTransform {
  transform(value: string | null | undefined): string | null | undefined {
    if (value == null) return value;
    if (value === '') return '';
    return value
      .split(' ')
      .map(w => (w[0] ? w[0].toUpperCase() + w.slice(1).toLowerCase() : ''))
      .join(' ');
  }
}
