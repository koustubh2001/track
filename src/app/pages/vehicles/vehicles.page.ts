import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-vehicles-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './vehicles.page.html',
  styleUrl: './vehicles.page.scss'
})
export class VehiclesPageComponent {
  protected title = signal('Vehicles');
  protected items = signal(Array.from({ length: 12 }, (_, i) => ({ id: i + 1, name: `Vehicle ${i + 1}`, status: i % 3 === 0 ? 'delayed' : i % 2 === 0 ? 'enroute' : 'idle' })));
}

