import { computed, inject, Injectable, signal } from '@angular/core';
import { PORTFOLIO } from '../data/portfolio.data';
import {
  PortfolioData,
  Project,
  Testimonial,
} from '../models/portfolio.models';
import { FirestoreService } from './firestore.service';

@Injectable({
  providedIn: 'root',
})
export class PortfolioService {
  private readonly firestore = inject(FirestoreService);
  private readonly data = signal<PortfolioData>(PORTFOLIO);

  readonly profile = computed(() => this.data().profile);
  readonly about = computed(() => this.data().about);
  readonly skillGroups = computed(() => this.data().skillGroups);
  readonly projects = computed(() => this.data().projects);
  readonly experience = computed(() => this.data().experience);
  readonly education = computed(() => this.data().education);
  readonly certifications = computed(() => this.data().certifications);
  readonly testimonials = computed(() => this.data().testimonials);
  readonly articles = computed(() => this.data().articles);
  readonly remoteError = signal('');

  async loadRemoteContent(): Promise<void> {
    if (!this.firestore.isConfigured) {
      return;
    }

    try {
      const [projects, testimonials] = await Promise.all([
        this.firestore.getCollection<Project>('projects'),
        this.firestore.getCollection<Testimonial>('testimonials'),
      ]);

      this.data.update((current) => ({
        ...current,
        projects: projects.length ? projects : current.projects,
        testimonials: testimonials.length ? testimonials : current.testimonials,
      }));
    } catch (error) {
      console.error('No se pudo cargar el contenido dinámico.', error);
      this.remoteError.set(
        'No se pudo cargar el contenido dinámico. Se muestra el contenido local.',
      );
    }
  }
}
