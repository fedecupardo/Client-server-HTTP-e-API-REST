import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Quote, QuoteService } from '../services/quote-service';

@Component({
  selector: 'app-citazioni',
  standalone: true,
  imports: [],
  templateUrl: './citazioni.html',
  styleUrl: './citazioni.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Citazioni {
  private readonly quoteService = inject(QuoteService);

  readonly citazione = signal<Quote | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);

  constructor() {
    this.nuovaCitazione();
  }

  nuovaCitazione(): void {
    this.loading.set(true);
    this.errore.set(null);

    this.quoteService.getQuote().subscribe({
      next: (dati) => {
        this.citazione.set(dati);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(err.status === 0
          ? 'Nessuna risposta dal server: controlla la connessione.'
          : `Non è stato possibile caricare la citazione (errore ${err.status}).`);
        this.loading.set(false);
      },
    });
  }
}