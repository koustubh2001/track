import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-download-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './download.page.html',
  styleUrl: './download.page.scss'
})
export class DownloadPageComponent {
  protected title = signal('Download');
}

