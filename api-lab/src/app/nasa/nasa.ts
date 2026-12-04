import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { Apod, NasaService } from '../services/nasa-service';

@Component({
  selector: 'app-nasa',
  standalone: true,
  imports: [],
  templateUrl: './nasa.html',
  styleUrl: './nasa.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Nasa {
  private readonly nasaService = inject(NasaService);

  readonly apod = signal<Apod | null>(null);
  readonly giorniSettimana = signal<Apod[]>([]);
  readonly loading = signal(false);
  readonly loadingSettimana = signal(false);
  readonly errore = signal<string | null>(null);
  readonly erroreSettimana = signal<string | null>(null);
  readonly oggi = this.dataLocale(new Date());

  constructor() {
    this.carica(this.oggi);
  }

  carica(data: string = this.oggi): void {
    if (!data) {
      this.errore.set('Seleziona una data prima di continuare.');
      return;
    }

    this.loading.set(true);
    this.errore.set(null);
    this.nasaService.getApod(data).subscribe({
      next: (dati) => {
        this.apod.set(dati);
        this.loading.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.errore.set(this.messaggioErrore(err));
        this.loading.set(false);
      },
    });
  }

  caricaSettimana(fine: string): void {
    if (!fine) {
      this.erroreSettimana.set('Seleziona una data per caricare la settimana.');
      return;
    }

    const dataFine = new Date(`${fine}T12:00:00`);
    if (Number.isNaN(dataFine.getTime())) {
      this.erroreSettimana.set('La data selezionata non è valida.');
      return;
    }

    const dataInizio = new Date(dataFine);
    dataInizio.setDate(dataInizio.getDate() - 6);
    const inizio = this.dataLocale(dataInizio);

    this.loadingSettimana.set(true);
    this.erroreSettimana.set(null);
    this.nasaService.getSettimana(inizio, fine).subscribe({
      next: (risultati) => {
        this.giorniSettimana.set(risultati);
        this.loadingSettimana.set(false);
      },
      error: (err: HttpErrorResponse) => {
        this.erroreSettimana.set(this.messaggioErrore(err));
        this.loadingSettimana.set(false);
      },
    });
  }

  private dataLocale(data: Date): string {
    const anno = data.getFullYear();
    const mese = String(data.getMonth() + 1).padStart(2, '0');
    const giorno = String(data.getDate()).padStart(2, '0');
    return `${anno}-${mese}-${giorno}`;
  }

  private messaggioErrore(err: HttpErrorResponse): string {
    switch (err.status) {
      case 0:
        return 'Nessuna risposta dal server: controlla la connessione.';
      case 400:
        return 'Data non valida: scegli un giorno tra il 16 giugno 1995 e oggi.';
      case 403:
        return 'Chiave API non valida: controlla nasaKey nei file di environment.';
      case 404:
        return 'Nessuna foto disponibile per questa data.';
      case 429:
        return 'Troppe richieste: hai superato il limite della chiave. Riprova più tardi.';
      default:
        return `Errore ${err.status}: ${err.message}`;
    }
  }
}