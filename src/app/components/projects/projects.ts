import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-projects',
  imports: [],
  templateUrl: './projects.html',
  styleUrl: './projects.css',
})
export class Projects {
  private readonly portfolio = inject(PortfolioService);
  protected readonly projects = this.portfolio.projects;
  protected readonly remoteError = this.portfolio.remoteError;
}
