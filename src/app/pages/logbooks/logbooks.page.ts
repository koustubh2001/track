import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logbooks-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logbooks.page.html',
  styleUrl: './logbooks.page.scss'
})
export class LogbooksPageComponent {
  protected title = signal('Logbooks');
  protected entries = signal(Array.from({ length: 10 }, (_, i) => ({ ts: `2025-12-${(i+1).toString().padStart(2,'0')}`, note: `Inspection ${i + 1}` })));
}

