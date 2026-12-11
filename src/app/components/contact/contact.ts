import {
  Component,
  inject,
  signal,
} from '@angular/core';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { PortfolioService } from '../../core/services/portfolio.service';
import { FirestoreService } from '../../core/services/firestore.service';

type SubmitState = 'idle' | 'sending' | 'success' | 'mailto' | 'error';

@Component({
  selector: 'app-contact',
  imports: [ReactiveFormsModule],
  templateUrl: './contact.html',
  styleUrl: './contact.css',
})
export class Contact {
  private readonly portfolio = inject(PortfolioService);
  private readonly firestore = inject(FirestoreService);
  private readonly formBuilder = inject(FormBuilder);

  protected readonly profile = this.portfolio.profile;
  protected readonly isFirebaseReady = this.firestore.isConfigured;
  protected readonly state = signal<SubmitState>('idle');

  protected readonly form = this.formBuilder.nonNullable.group({
    name: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    message: ['', [Validators.required, Validators.minLength(10)]],
  });

  protected async onSubmit(): Promise<void> {
    if (this.state() === 'sending') {
      return;
    }

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    const { name, email, message } = this.form.getRawValue();
    this.state.set('sending');

    try {
      if (this.firestore.isConfigured) {
        await this.firestore.addContactMessage({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
        });
        this.form.reset();
        this.state.set('success');
        return;
      }

      const subject = encodeURIComponent(`Contacto desde el portafolio — ${name.trim()}`);
      const body = encodeURIComponent(
        `${message.trim()}\n\n— ${name.trim()}\n${email.trim()}`,
      );
      window.location.href = `mailto:${this.profile().email}?subject=${subject}&body=${body}`;
      this.state.set('mailto');
    } catch (error) {
      console.error('No se pudo enviar el mensaje.', error);
      this.state.set('error');
    }
  }
}
