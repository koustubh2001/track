import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-schedule-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './schedule.page.html',
  styleUrl: './schedule.page.scss'
})
export class SchedulePageComponent {
  protected title = signal('Schedule');
  protected items = signal(Array.from({ length: 6 }, (_, i) => ({ route: `Route ${i + 1}`, window: `0${i + 8}:00 - 1${i}:30` })));
}

