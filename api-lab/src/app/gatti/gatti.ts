import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { CatFact, CatService } from '../services/cat-service';

@Component({
  selector: 'app-gatti',
  standalone: true,
  imports: [],
  templateUrl: './gatti.html',
  styleUrl: './gatti.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Gatti {
  private readonly catService = inject(CatService);

  readonly fatto = signal<CatFact | null>(null);
  readonly loading = signal(false);
  readonly errore = signal<string | null>(null);
  readonly cronologia = signal<CatFact[]>([]);

  readonly mediaLunghezza = computed(() => {
    const fatti = this.cronologia();
    if (fatti.length === 0) {
      return 0;
    }

    const totale = fatti.reduce((somma, elemento) => somma + elemento.length, 0);
    return Math.round((totale / fatti.length) * 10) / 10;
  });

  constructor() {
    this.nuovoFatto();
  }

  nuovoFatto(): void {
    this.loading.set(true);
    this.errore.set(null);

    this.catService.getFact().subscribe({
      next: (dati) => {
        this.fatto.set(dati);
        this.cronologia.update((lista) => [dati, ...lista].slice(0, 5));
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(this.messaggioErrore(err));
        this.loading.set(false);
      },
    });
  }

  private messaggioErrore(err: HttpErrorResponse): string {
    if (err.status === 0) {
      return 'Nessuna risposta dal server: controlla la connessione.';
    }
    return `Non è stato possibile caricare il fatto (errore ${err.status}). Riprova più tardi.`;
  }
}