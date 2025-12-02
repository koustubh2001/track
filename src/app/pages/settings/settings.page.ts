import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-settings-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './settings.page.html',
  styleUrl: './settings.page.scss'
})
export class SettingsPageComponent {
  protected title = signal('Settings');
  protected dark = signal(false);
  toggleDark() { this.dark.set(!this.dark()); }
}

