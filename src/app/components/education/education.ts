import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-education',
  imports: [],
  templateUrl: './education.html',
  styleUrl: './education.css',
})
export class Education {
  private readonly portfolio = inject(PortfolioService);
  protected readonly education = this.portfolio.education;
  protected readonly certifications = this.portfolio.certifications;
}
