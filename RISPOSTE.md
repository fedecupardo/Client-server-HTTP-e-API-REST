# Risposte — Modulo 04: Client, server, HTTP e API REST

Questo file contiene lo svolgimento delle prove della dispensa 04.01 e le risposte alle domande del laboratorio 04.02.

---

# 1. Dispensa 04.01 — Client, server, HTTP e API REST

## Domanda: perché il browser non può collegarsi direttamente al database?

Perché dovrebbe conoscere l'indirizzo del database e credenziali come username e password. Queste informazioni finirebbero nel dispositivo dell'utente e potrebbero essere lette o copiate. Inoltre l'utente potrebbe provare a evitare i controlli dell'applicazione. Il backend protegge il database, applica le regole, controlla i permessi e permette al client di accedere ai dati soltanto attraverso endpoint definiti.

## Prova tu: tre applicazioni di tutti i giorni

| Applicazione | Due operazioni del client | Due operazioni del server | Dato che non è salvato soltanto sul telefono |
|---|---|---|---|
| App di messaggistica | mostra le conversazioni; permette di scrivere e inviare messaggi | riceve e salva i messaggi; li consegna agli altri utenti | cronologia delle conversazioni sincronizzata |
| Registro elettronico | mostra voti e assenze; permette di inviare una giustificazione | verifica l'identità; legge e aggiorna i dati nel database | voti e assenze |
| Streaming musicale | mostra il catalogo; riproduce il brano scelto | cerca il brano; verifica l'abbonamento e invia il flusso audio | catalogo musicale e playlist sincronizzate |

## Prova tu: codici di stato

| Situazione | Codice | Motivo |
|---|---:|---|
| (a) Lo studente con ID 999 non esiste | **404 Not Found** | La risorsa richiesta non è presente. |
| (b) Si invia uno studente senza il campo obbligatorio `nome` | **400 Bad Request** | I dati della richiesta non superano la validazione. |
| (c) Si tenta di cancellare uno studente senza aver fatto login | **401 Unauthorized** | L'utente non è autenticato. |
| (d) Il server non riesce a collegarsi al database | **500 Internal Server Error** | È un problema interno del server. |
| (e) La cancellazione è andata a buon fine | **204 No Content** | La richiesta è riuscita e non serve restituire un body. |

## Prova tu: endpoint REST per la biblioteca

| Operazione | Metodo e endpoint | Risposta tipica |
|---|---|---|
| Elenco dei libri disponibili | `GET /api/libri?disponibili=true` | `200 OK` con la lista JSON dei libri disponibili |
| Dettaglio di un libro | `GET /api/libri/5` | `200 OK` con il libro, oppure `404 Not Found` |
| Nuova prenotazione | `POST /api/prenotazioni` con `libroId` e dati dell'utente nel body JSON | `201 Created` con la prenotazione creata |
| Annullamento di una prenotazione | `DELETE /api/prenotazioni/12` | `204 No Content`, oppure `404 Not Found` |
| Prenotazioni di un libro | `GET /api/libri/5/prenotazioni` | `200 OK` con la lista delle prenotazioni del libro |

Gli endpoint usano nomi di risorse (`libri`, `prenotazioni`); l'operazione è indicata dal metodo HTTP.

## Prova tu: curl e scheda Network

1. Per vedere risposta HTTP completa, header e body:

   ```bash
   curl -i https://catfact.ninja/fact
   ```

   La richiesta è un `GET`. La risposta dell'API è un JSON con i campi `fact` e `length`; il tipo di contenuto è normalmente `application/json`. Il codice effettivo e gli header vanno letti nell'output del comando, perché possono cambiare in caso di indisponibilità o limitazioni del servizio.

2. Nella scheda Network, con filtro Fetch/XHR, si seleziona una richiesta API e si annotano metodo, URL e Status. Per esempio, la chiamata al fatto dei gatti usa `GET https://catfact.ninja/fact`; in caso di risposta positiva il codice è normalmente `200`. La durata è variabile in base alla connessione e al server, quindi va misurata sul proprio dispositivo e non è un valore fisso.

## Domande di verifica (1–12)

### 1. Modello client-server con il registro elettronico

Il client è l'app o il sito aperto sul computer o sul telefono: mostra voti e assenze e raccoglie i comandi dell'utente. Il server è il programma remoto che riceve le richieste, verifica l'utente e legge o aggiorna i dati. I voti e le assenze sono conservati nel database collegato al server, non soltanto sul telefono.

### 2. Che cos'è HTTP? Parti di richiesta e risposta

HTTP (HyperText Transfer Protocol) è il protocollo con cui client e server web si scambiano richieste e risposte. Una richiesta è composta da **metodo**, **URL**, **header** e **body**. Una risposta contiene **codice di stato**, **header** e **body**.

### 3. Che cosa significa HTTP senza stato?

Significa che ogni richiesta è indipendente e il server non conserva automaticamente la memoria delle richieste precedenti. Per riconoscere l'utente, il client deve inviare a ogni richiesta un elemento di autenticazione, per esempio un cookie o un token nell'header `Authorization`.

### 4. Metodi HTTP e CRUD

- `POST` = Create, crea una risorsa: `POST /api/studenti`.
- `GET` = Read, legge una risorsa: `GET /api/studenti/5`.
- `PUT` = Update completo, sostituisce una risorsa: `PUT /api/studenti/5`.
- `PATCH` = Update parziale, modifica alcuni campi: `PATCH /api/studenti/5`.
- `DELETE` = Delete, cancella una risorsa: `DELETE /api/studenti/5`.

### 5. Differenza tra PUT e PATCH; tra 401 e 403

Con `PUT` si invia la risorsa completa e il server la sostituisce; con `PATCH` si inviano soltanto i campi da modificare. `401 Unauthorized` significa che l'utente non è autenticato o manca un token valido; `403 Forbidden` significa che l'utente è riconosciuto ma non ha il permesso di eseguire quell'operazione.

### 6. Che cos'è un'API REST e perché usa sostantivi plurali?

Un'API REST espone risorse tramite URL e usa i metodi HTTP per indicare le operazioni. Gli endpoint identificano risorse con sostantivi, spesso al plurale, come `/api/studenti`; non contengono verbi perché l'azione è già espressa dal metodo (`GET`, `POST`, `DELETE` e così via).

### 7. Richiesta curl per aggiungere "pane" alla lista della spesa

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"elemento":"pane"}' \
  http://localhost:5000/api/spesa
```

### 8. Dal click alla tabella aggiornata in Angular

1. L'utente clicca il pulsante nella pagina Angular.
2. Il componente chiama un metodo del servizio che gestisce gli studenti.
3. Il servizio usa `HttpClient` per inviare una richiesta `GET` all'endpoint, per esempio `/api/studenti`.
4. Il browser invia la richiesta HTTP al backend.
5. Il backend controlla la richiesta e i permessi, interroga il database e prepara la lista degli studenti.
6. Il server risponde, normalmente con `200 OK` e un body JSON.
7. L'`Observable` di `HttpClient` emette i dati; il componente li salva in un `signal`.
8. Angular rileva il cambiamento del signal e aggiorna la tabella mostrata nella pagina.

### 9. Differenza tra 404 e 500 e come indagare

Il `500` è sicuramente un problema del server: il backend ha incontrato un errore durante la richiesta `GET /api/studenti`. Il `404` di `GET /api/studenti/12` può semplicemente significare che lo studente 12 non esiste. Nella scheda Network controllerei URL, metodo, status e body della risposta. Per il 500 controllerei anche i log del backend e l'eventuale errore nel collegamento al database.

### 10. Perché `POST /api/cancellaStudente?id=5` non è REST?

L'URL contiene un verbo e l'azione non è espressa dal metodo HTTP. L'alternativa corretta è `DELETE /api/studenti/5`. Se la cancellazione riesce, il server può rispondere `204 No Content`; se lo studente non esiste, può rispondere `404 Not Found`.

### 11. Idempotenza di DELETE e POST

Un'operazione è idempotente quando ripeterla lascia il sistema nello stesso stato che si avrebbe eseguendola una sola volta. `DELETE /api/studenti/5` è idempotente: dopo la prima cancellazione, ripeterla non elimina altri studenti. `POST` normalmente non è idempotente: ripeterlo può creare due risorse uguali. Per questo non si deve ripetere automaticamente un POST senza una strategia, per esempio una chiave di idempotenza gestita dal server.

### 12. Perché può arrivare 429 e come comportarsi

Il codice `429 Too Many Requests` indica che è stato superato il limite di richieste consentito nel periodo. Può dipendere da richieste troppo frequenti, da più utenti che condividono la stessa chiave o da una chiave dimostrativa con limiti bassi. Lato client conviene evitare chiamate inutili, non ricaricare continuamente, usare cache quando possibile e attendere prima di riprovare (rispettando `Retry-After`, se presente). Lato organizzazione si può usare una chiave personale, custodirla correttamente e controllare i limiti previsti dal servizio.

---

# 2. Laboratorio 04.02 — Angular chiama un'API

## Domande a cui rispondere (1–10)

### 1. A che cosa serve `provideHttpClient()` e dove si scrive?

Configura `HttpClient` tra i provider dell'applicazione Angular, così i servizi possono riceverlo con `inject(HttpClient)`. Si scrive in `src/app/app.config.ts`.

### 2. Perché `getFact()` restituisce `Observable<CatFact>`? Quando parte la richiesta?

La risposta arriva dalla rete in modo asincrono: `Observable<CatFact>` rappresenta il flusso che emetterà il fatto quando il server risponde. La richiesta HTTP parte quando ci si iscrive all'Observable con `subscribe()`.

### 3. Perché `fatto`, `loading` ed `errore` sono signal?

Sono valori che cambiano nel tempo quando parte la richiesta, arriva la risposta o si verifica un errore. I signal permettono ad Angular di rilevare questi cambiamenti e aggiornare la pagina. Con proprietà semplici, in un'app zoneless/OnPush, la risposta potrebbe essere salvata ma la vista potrebbe non aggiornarsi nel momento previsto.

### 4. Richiesta a catfact.ninja e modalità Offline

La chiamata è un `GET` a `https://catfact.ninja/fact`; in caso di successo la risposta è normalmente `200 OK` e il `Content-Type` è `application/json`. La durata dipende dalla rete e dal server, quindi va letta nella scheda Network. In modalità Offline il browser non riesce a contattare il server: non arriva una risposta HTTP e Angular segnala lo stato `0`, che indica un errore di rete senza codice HTTP ricevuto.

### 5. Perché ci sono due file environment?

Separano la configurazione di sviluppo e quella di produzione. `ng serve` usa `environment.development.ts` grazie alla sostituzione configurata in `angular.json`; `ng build` usa `environment.ts`. Nel codice si importa sempre `environment`.

### 6. Perché i due file environment sono ignorati e quello example no?

I due file reali possono contenere la chiave personale NASA e non devono entrare nei commit. `environment.example.ts` contiene soltanto un valore dimostrativo e serve a spiegare quali proprietà sono necessarie. Chi clona copia il file example nei due file locali e sostituisce `DEMO_KEY` con la propria chiave.

### 7. Che cosa fa `HttpParams` e perché si riassegna?

`HttpParams` costruisce la query string della richiesta, ad esempio `?api_key=...&date=...`, codificando i parametri. È immutabile: `set()` restituisce un nuovo oggetto e non modifica quello precedente. Perciò bisogna scrivere `params = params.set(...)` per conservare anche il nuovo parametro.

### 8. Quali codici gestisce la pagina NASA?

- `0`: nessuna risposta dal server, per esempio connessione assente.
- `400`: richiesta non valida, per esempio una data non accettata.
- `403`: chiave API non valida o non autorizzata.
- `404`: contenuto non disponibile per la data richiesta.
- `429`: limite di richieste superato.

### 9. Perché la DEMO_KEY si esaurisce prima a scuola?

Perché i computer della scuola possono condividere lo stesso indirizzo IP pubblico. Le richieste di molti studenti contribuiscono quindi allo stesso limite associato alla chiave dimostrativa e all'indirizzo IP.

### 10. La chiave è fuori da GitHub ma visibile in Network: è un problema?

Sì, se si pretende che sia davvero segreta: il file ignorato evita che venga pubblicata nel repository, ma il browser deve inviare la chiave e quindi chi usa l'app può leggerla nella scheda Network. Per una credenziale che deve restare segreta la chiamata va spostata in un backend: il backend legge la chiave da una variabile d'ambiente, chiama la NASA e restituisce i dati al frontend senza esporre la chiave.

## Prova tu — livello 1: pagina Citazioni

È stata aggiunta la pagina `Citazioni`, il servizio `QuoteService` e la rotta `/citazioni`. Il servizio chiama `https://dummyjson.com/quotes/random` e usa l'interfaccia:

```ts
export interface Quote {
  id: number;
  quote: string;
  author: string;
}
```

La pagina mostra citazione e autore, gestisce caricamento ed errore con tre signal e permette di caricare una nuova citazione.

## Prova tu — livello 2: cronologia dei gatti

Nella pagina Gatti `cronologia` è un `signal<CatFact[]>`. Quando arriva un fatto nuovo viene aggiornato con:

```ts
this.cronologia.update(lista => [dati, ...lista].slice(0, 5));
```

In questo modo il fatto più recente è in cima e vengono conservati soltanto gli ultimi cinque. Il `computed` `mediaLunghezza` calcola la media del campo `length` degli elementi presenti nella cronologia.

## Prova tu — livello 3: una settimana di foto NASA

Il servizio `NasaService` espone `getSettimana(inizio, fine)`, che invia un'unica richiesta APOD con i parametri `start_date` ed `end_date`. La pagina calcola l'inizio sottraendo sei giorni alla data scelta e mostra i risultati in una griglia di card. Alcuni giorni possono avere `media_type` diverso da `image`: in quel caso viene mostrato un link invece di un tag immagine.

Con `forkJoin` e sette chiamate separate a `getApod()` si consumerebbero **sette richieste** dal limite della chiave, una per ciascun giorno. La richiesta con `start_date` ed `end_date` è invece una singola chiamata API che restituisce l'array.

## Osservazione pratica della rete

I codici di stato e il tempo di risposta effettivi dipendono dal momento in cui si esegue il laboratorio, dalla connessione e dai limiti delle API. Per questo le risposte che richiedono durata, header o stato corrente vanno verificate nella scheda Network o con `curl -i`, senza inventare un valore fisso.