import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-logout-page',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './logout.page.html',
  styleUrl: './logout.page.scss'
})
export class LogoutPageComponent {
  constructor(private router: Router) {
    setTimeout(() => this.router.navigateByUrl('/'), 1200);
  }
}

