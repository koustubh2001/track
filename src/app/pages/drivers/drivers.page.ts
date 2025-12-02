import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-drivers-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './drivers.page.html',
  styleUrl: './drivers.page.scss'
})
export class DriversPageComponent {
  protected title = signal('Drivers');
  protected drivers = signal(Array.from({ length: 8 }, (_, i) => ({ name: `Driver ${i + 1}`, rating: (Math.random()*2+3).toFixed(1) })));
}

