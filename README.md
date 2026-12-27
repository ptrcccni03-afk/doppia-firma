# Doppia Firma

**Che cos'è.** Un'applicazione web dimostrativa che gestisce la revisione dei documenti preparati con l'intelligenza artificiale in una società di consulenza.

**Come funziona.** L'AI prepara la bozza. Chi l'ha usata controlla richiesta, dati e fonti, e firma; un esperto corregge o conferma il contenuto, e firma. Senza le due firme il documento non può essere consegnato al cliente.

**A che cosa serve.** A individuare gli errori dell'AI prima della consegna, a sapere sempre chi risponde del documento e a riutilizzare le correzioni nei lavori successivi.

## [Apri l'applicazione](https://ptrcccni03-afk.github.io/doppia-firma/)

Funziona da computer e da telefono, senza installazione. Una demo guidata di circa un minuto mostra l'intero percorso.

<a href="https://ptrcccni03-afk.github.io/doppia-firma/"><img src="docs/immagini/schermata-app.png" width="100%" alt="Schermata dell'applicazione: un documento con la correzione del Garante in evidenza e le due firme, di Anna e di Marco."></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/immagini/firme-scuro.png">
  <img src="docs/immagini/firme-chiaro.png" width="100%" alt="Le firme di Anna, il Pilota, e di Marco, il Garante, unite da un sigillo. Il Pilota risponde di come è stata usata l'AI, il Garante risponde del giudizio davanti al cliente.">
</picture>

## Che cosa si può fare nell'applicazione

- **Richiedere un documento**: lista di mercati, proposta, relazione di avanzamento, scheda opportunità o traccia per un primo incontro.
- **Proteggere i dati**: importi, contatti e nomi riconosciuti vengono tolti dalla richiesta; contratti, stipendi e dati riservati bloccano l'uso dell'AI.
- **Rivedere e firmare**: l'applicazione segnala il punto più dubbio e registra ogni correzione, con il nome di chi l'ha fatta.
- **Consegnare al cliente**: una pagina stampabile riporta il documento, il contributo dell'AI e il responsabile.
- **Riutilizzare le correzioni**: quelle confermate diventano regole comuni e correggono le bozze successive.

## Il metodo

<img src="docs/immagini/schema-metodo.png" width="100%" alt="Le cinque fasi: richiesta, bozza dell'AI, prima firma del Pilota, seconda firma del Garante, consegna al cliente. Le correzioni confermate in Officina diventano regole comuni e migliorano le bozze successive.">

| Ruolo | Responsabilità |
|---|---|
| **Pilota** | Prepara la bozza con l'AI e risponde di come è stata usata: richiesta, dati e fonti. |
| **Garante** | Risponde del giudizio davanti al cliente. Per firmare deve prendere posizione: correggere oppure confermare. |
| **Referente AI** | Prepara l'Officina, l'incontro periodico sulle correzioni, e pubblica le regole confermate. Non decide da solo. |

I ruoli sono assegnati in base alla competenza, non all'anzianità. Una correzione confermata dagli altri Garanti diventa una regola comune e si applica alle bozze successive, entro il proprio ambito.

## Percorso dimostrativo

1. Aprire l'applicazione e selezionare «Comincia la demo guidata»: l'AI ha già preparato una lista di mercati.
2. Firmare come **Anna**, il Pilota, e trasmettere il documento a Marco.
3. Passare a **Marco**, il Garante, e scegliere se mantenere o togliere il punto dubbio: la scelta è la firma.
4. Aprire la pagina destinata al cliente, che indica il contributo dell'AI, quello delle persone e il responsabile.
5. In Officina, registrare come **Luca** le conferme di Sara ed Elena. La lista di mercati successiva, per il cliente Vela, risulta già corretta.

Una guida in sei passi indica a ogni passaggio chi si sta impersonando e quale comando usare. Le spiegazioni si aprono dal simbolo «i». Per ricominciare basta tornare alla pagina iniziale con un clic sul logo.

## Avvertenze

- Il progetto è un prototipo didattico realizzato da un gruppo di studenti universitari.
- Nessun sistema di AI è collegato: le bozze sono predisposte. Persone, clienti, dati e fonti dell'applicazione sono inventati.
- Le firme hanno valore dimostrativo e non legale.
- I dati restano nel browser. Si raccomanda di non inserire informazioni reali.

## Esecuzione locale

L'applicazione non ha dipendenze: il codice si trova nella cartella `docs`. È sufficiente scaricare la repository e aprire `docs/index.html`.

## Approfondimenti

Materiale facoltativo, nella cartella [`approfondimenti`](approfondimenti). Non è necessario per usare l'applicazione.

| Documento | Contenuto | Pagine |
|---|---|---|
| [Paper finale](approfondimenti/Paper-finale.pdf) | L'elaborato nel formato richiesto dal corso: contesto, principi, proposte | 4 |
| [Paper completo](approfondimenti/Paper-completo.pdf) | La trattazione estesa: ricerca, metodo, esempio, fasi, indicatori, limiti, schede da stampare e bibliografia | 22 |
| [Presentazione](approfondimenti/Presentazione.pdf) | Le slide della proposta | 22 |

## Versioni

Le versioni seguono lo schema `principale.secondaria.correzione` e corrispondono ai [tag della repository](https://github.com/ptrcccni03-afk/doppia-firma/tags).

| Versione | Data | Contenuto |
|---|---|---|
| 1.2.6 | 28 dicembre 2026 | Paper finale, paper completo e presentazione: roadmap corretta, apprendimento reciproco, raccolta degli indicatori, titolo più preciso |
| 1.2.5 | 27 dicembre 2026 | Paper finale: corretto un refuso nell'intestazione |
| 1.2.4 | 27 dicembre 2026 | Paper completo rifatto: nuova struttura, nuova grafica, fonti ricontrollate, schede da stampare |
| 1.2.3 | 27 dicembre 2026 | Paper finale: descrizione del prototipo nell'abstract e nella sezione 3.1 |
| 1.2.2 | 27 dicembre 2026 | Pagina iniziale centrata sull'applicazione; documenti raccolti nella cartella `approfondimenti` |
| 1.2.1 | 27 dicembre 2026 | Paper completo: tolta una cifra non confermata sulla versione pubblicata dello studio citato |
| 1.2.0 | 27 dicembre 2026 | Applicazione: apertura dalla pagina iniziale, demo guidata, interfaccia più essenziale, modalità scura. Paper finale reimpaginato, con nuove figure |
| 1.1.0 | 27 dicembre 2026 | Paper finale nel formato del corso, presentazione in PDF, codice dell'applicazione in una cartella dedicata |
| 1.0.0 | 27 dicembre 2026 | Prima versione completa: applicazione, paper finale e paper completo |
