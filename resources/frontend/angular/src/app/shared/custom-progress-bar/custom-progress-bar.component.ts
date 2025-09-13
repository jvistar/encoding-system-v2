import { DecimalPipe } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-custom-progress-bar',
  standalone: true,
  imports: [DecimalPipe],
  templateUrl: './custom-progress-bar.component.html',
  styleUrl: './custom-progress-bar.component.scss'
})
export class CustomProgressBarComponent {
  @Input() currentValue: number = 0; // Current progress value
  @Input() totalValue: number = 100; // Total value (maximum) for the progress bar
  @Input() color: string = '#3f51b5'; // Color of the progress bar
}
