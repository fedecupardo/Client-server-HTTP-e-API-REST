# Client-server, HTTP e API REST — laboratorio Angular

Repository dell'esercitazione del Modulo 04. Contiene l'applicazione Angular `api-lab` e le risposte agli esercizi teorici e pratici.

## Funzionalità realizzate

- **Gatti**: richiesta HTTP a `https://catfact.ninja/fact`, visualizzazione del fatto, stato di caricamento ed errore, cronologia degli ultimi cinque fatti e lunghezza media.
- **NASA**: Astronomy Picture of the Day (APOD), selezione della data, gestione dei codici di errore e galleria di sette giorni.
- **Citazioni**: citazione casuale da `https://dummyjson.com/quotes/random`.
- **Navigazione**: routing Angular e navbar Bootstrap.
- **Risposte**: `RISPOSTE.md` raccoglie le risposte alle domande delle due dispense e lo svolgimento delle prove proposte.

## Requisiti

Il laboratorio richiede **Angular CLI 22**. La tabella ufficiale di compatibilità di Angular 22 indica Node.js **22.22.3 o superiore nella serie 22**, **24.15.0 o superiore nella serie 24**, oppure la serie 26 da **26.0.0**; TypeScript deve essere **>=6.0.0 e <6.1.0**. La dispensa richiede Node.js 24, quindi è consigliato usare Node.js 24.15 o superiore nella serie 24. Verifica le versioni con:

```bash
node --version
ng version
```

## Avvio

Apri il terminale nella cartella `api-lab`:

```bash
cd api-lab
npm install
```

### Configurazione della NASA API key

La chiave personale non è inclusa nel repository. Prima di avviare l'applicazione, crea i due file locali partendo dall'esempio:

```bash
cp src/environments/environment.example.ts src/environments/environment.ts
cp src/environments/environment.example.ts src/environments/environment.development.ts
```

Su Windows PowerShell puoi usare:

```powershell
Copy-Item src/environments/environment.example.ts src/environments/environment.ts
Copy-Item src/environments/environment.example.ts src/environments/environment.development.ts
```

Apri entrambi i file appena creati e sostituisci `DEMO_KEY` con la tua chiave ottenuta da [api.nasa.gov](https://api.nasa.gov/). I file `environment.ts` ed `environment.development.ts` sono esclusi da Git tramite `api-lab/.gitignore`; nel repository deve rimanere soltanto `environment.example.ts`.

Avvia il server:

```bash
ng serve
```

Poi visita `http://localhost:4200`. Per un Codespace, se il server rifiuta l'host, usa:

```bash
ng serve --host 0.0.0.0 --allowed-hosts
```

Per compilare l'applicazione:

```bash
ng build
```

## Struttura

```text
.
├── README.md
├── RISPOSTE.md
└── api-lab/
    ├── angular.json
    ├── package.json
    ├── .gitignore
    └── src/
        ├── app/
        │   ├── citazioni/
        │   ├── gatti/
        │   ├── nasa/
        │   ├── services/
        │   ├── app.config.ts
        │   ├── app.routes.ts
        │   ├── app.ts
        │   └── app.html
        └── environments/
            └── environment.example.ts
```

## Nota sulla sicurezza della chiave

Il `.gitignore` impedisce di caricare la chiave nei commit, ma non la rende segreta nell'applicazione pubblica: una chiave inserita nel frontend può essere vista nella scheda Network del browser. Per una credenziale che deve restare davvero segreta, la chiamata alla NASA deve passare da un backend (per esempio Flask) che legge la chiave da una variabile d'ambiente e restituisce al frontend soltanto i dati necessari.

## Documentazione dell'esercitazione

Le spiegazioni e le risposte sono in [`RISPOSTE.md`](./RISPOSTE.md).