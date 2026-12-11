import { Component, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';
import { SkillLevel } from '../../core/models/portfolio.models';

@Component({
  selector: 'app-skills',
  imports: [],
  templateUrl: './skills.html',
  styleUrl: './skills.css',
})
export class Skills {
  private readonly portfolio = inject(PortfolioService);

  protected readonly skillGroups = this.portfolio.skillGroups;
  protected readonly dots = [1, 2, 3];
  protected readonly levels: Record<SkillLevel, number> = {
    'Básico': 1,
    'Intermedio': 2,
    'Avanzado': 3,
  };
}
