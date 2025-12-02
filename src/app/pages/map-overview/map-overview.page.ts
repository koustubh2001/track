import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-map-overview-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './map-overview.page.html',
  styleUrl: './map-overview.page.scss'
})
export class MapOverviewPageComponent {
  protected title = signal('Map Overview');
}

