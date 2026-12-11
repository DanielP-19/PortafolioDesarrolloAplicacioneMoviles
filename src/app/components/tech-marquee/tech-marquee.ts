import { Component, computed, inject } from '@angular/core';
import { PortfolioService } from '../../core/services/portfolio.service';

@Component({
  selector: 'app-tech-marquee',
  imports: [],
  templateUrl: './tech-marquee.html',
  styleUrl: './tech-marquee.css',
})
export class TechMarquee {
  private readonly portfolio = inject(PortfolioService);

  protected readonly items = computed(() => {
    const seen = new Set<string>();
    const names: string[] = [];

    for (const group of this.portfolio.skillGroups()) {
      for (const item of group.items) {
        if (!seen.has(item.name)) {
          seen.add(item.name);
          names.push(item.name);
        }
      }
    }

    return names;
  });

  protected readonly repeatedItems = computed(() => [...this.items(), ...this.items()]);
}
