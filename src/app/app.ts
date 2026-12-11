import { Component, inject, OnInit } from '@angular/core';
import { PortfolioService } from './core/services/portfolio.service';
import { RevealOnScroll } from './shared/reveal-on-scroll.directive';
import { About } from './components/about/about';
import { Contact } from './components/contact/contact';
import { Education } from './components/education/education';
import { Experience } from './components/experience/experience';
import { Footer } from './components/footer/footer';
import { Hero } from './components/hero/hero';
import { Navbar } from './components/navbar/navbar';
import { Projects } from './components/projects/projects';
import { Skills } from './components/skills/skills';
import { TechMarquee } from './components/tech-marquee/tech-marquee';
import { Testimonials } from './components/testimonials/testimonials';

@Component({
  imports: [
    About,
    Contact,
    Education,
    Experience,
    Footer,
    Hero,
    Navbar,
    Projects,
    RevealOnScroll,
    Skills,
    TechMarquee,
    Testimonials,
  ],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App implements OnInit {
  private readonly portfolio = inject(PortfolioService);

  ngOnInit(): void {
    void this.portfolio.loadRemoteContent();
  }
}
