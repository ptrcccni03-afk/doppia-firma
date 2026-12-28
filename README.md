# Doppia Firma

**Che cos'è.** Un'applicazione web dimostrativa per rivedere i documenti preparati con l'intelligenza artificiale in una società di consulenza.

**Come funziona.** L'AI prepara la bozza. Chi l'ha usata controlla richiesta, dati e fonti, e firma. Chi conosce il cliente corregge o conferma il contenuto, e firma. Senza le due firme il documento non parte.

**A che cosa serve.** A trovare gli errori dell'AI prima della consegna, a sapere sempre chi risponde del documento e a riutilizzare le correzioni nei lavori successivi.

## [Apri l'applicazione](https://ptrcccni03-afk.github.io/doppia-firma/)

Funziona da computer e da telefono, in chiaro e in scuro, senza installazione. Una demo guidata di circa un minuto mostra l'intero percorso.

<p>
  <a href="https://ptrcccni03-afk.github.io/doppia-firma/">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="docs/immagini/schermata-app-scuro.png">
      <img src="docs/immagini/schermata-app-chiaro.png" width="100%" alt="Schermata dell'applicazione: un documento con la correzione del Garante in evidenza e le due firme, di Anna e di Marco.">
    </picture>
  </a>
</p>

## Il metodo

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/immagini/schema-metodo-scuro.png">
  <img src="docs/immagini/schema-metodo-chiaro.png" width="100%" alt="I cinque passi: Pilota e Garante scrivono che cosa si aspettano; l'AI prepara una bozza con le fonti e il punto più dubbio; il Pilota firma; il Garante sceglie e firma; la correzione confermata vale per i documenti successivi.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/immagini/firme-scuro.png">
  <img src="docs/immagini/firme-chiaro.png" width="100%" alt="Le firme di Anna, il Pilota, e di Marco, il Garante, unite da un sigillo. Il Pilota risponde di come è stata usata l'AI, il Garante risponde del giudizio davanti al cliente.">
</picture>

| Ruolo | Responsabilità |
|---|---|
| **Pilota** | Prepara la bozza con l'AI e risponde di come è stata usata: richiesta, dati e fonti. Controlla il punto dubbio segnalato dall'AI. |
| **Garante** | Risponde del giudizio ed è l'unico riferimento per il cliente. Per firmare prende posizione: corregge oppure conferma. |
| **Referente AI** | Prepara l'Officina, l'incontro periodico sulle correzioni, e pubblica le regole confermate. Non decide da solo. |

I ruoli seguono la competenza, non l'età. Una correzione confermata dagli altri Garanti diventa una regola comune e si applica alle bozze successive, entro il proprio ambito.

## La demo, in sei tappe

1. Scegliere «Comincia la demo guidata». **Anna**, il Pilota, scrive che cosa si aspetta e chiede la bozza di una lista di mercati.
2. Anna rilegge la bozza, la firma e la manda a Marco.
3. **Marco**, il Garante, decide sul punto dubbio: toglierlo o tenerlo. La scelta è la firma.
4. La pagina per il cliente dice che cosa ha fatto l'AI, che cosa hanno fatto le persone e chi è il riferimento.
5. In Officina **Luca**, il Referente AI, segna le conferme di Sara ed Elena: la correzione diventa una regola comune.
6. La lista successiva, per il cliente Vela, arriva già corretta.

In alto una guida dice a ogni tappa chi si sta impersonando e che cosa fare. Le spiegazioni si aprono dal simbolo «i». Un clic sul logo riporta alla pagina iniziale.

## Che cosa si può fare nell'applicazione

- **Chiedere un documento**: lista di mercati, proposta, relazione di avanzamento, scheda opportunità o traccia per un primo incontro.
- **Proteggere i dati**: importi, contatti e nomi riconosciuti vengono tolti dalla richiesta; contratti, stipendi e dati riservati fermano l'uso dell'AI.
- **Rivedere e firmare**: l'applicazione segnala il punto più dubbio e registra ogni correzione, con il nome di chi l'ha fatta.
- **Consegnare al cliente**: una pagina da stampare o condividere, con il contributo dell'AI e il riferimento per il cliente.
- **Riutilizzare le correzioni**: quelle confermate diventano regole comuni e correggono le bozze successive.
- **Misurare il valore**: copertura, qualità, tempo netto e beneficio percepito, senza contare quante volte si usa l'AI.

## Avvertenze

- È un prototipo didattico. Nessun sistema di AI è collegato: le bozze sono già scritte.
- Persone, clienti, dati e fonti dell'applicazione sono inventati.
- Le firme hanno valore dimostrativo e non legale.
- Tutto resta nel browser. Meglio non inserire informazioni reali.

## Approfondimenti

| Documento | Contenuto | Pagine |
|---|---|---|
| [In quattro pagine](approfondimenti/Paper-finale.pdf) | Il metodo in breve: contesto, principi, proposte, indicatori | 4 |
| [Paper completo](approfondimenti/Paper-completo.pdf) | Ricerca, metodo, un esempio dall'inizio alla fine, fasi, indicatori, limiti, schede da stampare e fonti | 22 |
| [Slide](approfondimenti/Presentazione.pdf) | Un'idea per pagina | 21 |

## Esecuzione locale

L'applicazione non ha dipendenze: il codice è nella cartella `docs`. Basta scaricare la repository e aprire `docs/index.html`.

## Versioni

Lo schema è `principale.secondaria.correzione`; ogni versione ha il suo [tag](https://github.com/ptrcccni03-afk/doppia-firma/tags).

| Versione | Data | Contenuto |
|---|---|---|
| 1.3.0 | 28 dicembre 2026 | Applicazione: un pulsante in alto passa dal tema chiaro a quello scuro, anche dalla pagina iniziale sul telefono |
| 1.2.9 | 28 dicembre 2026 | Paper completo: corretto un dato (19 punti percentuali, non 19%) |
| 1.2.8 | 28 dicembre 2026 | Pagina iniziale: l'immagine apre l'applicazione e segue il tema chiaro o scuro |
| 1.2.7 | 28 dicembre 2026 | Applicazione: aspetto nuovo in chiaro e in scuro, comandi più leggeri, uso più comodo dal telefono, si aggiunge alla schermata Home. Slide rifatte. Documenti e immagini aggiornati |
| 1.2.6 | 28 dicembre 2026 | Documenti: fasi di introduzione, apprendimento reciproco, raccolta degli indicatori |
| 1.2.5 | 27 dicembre 2026 | Tabella delle versioni |
| 1.2.4 | 27 dicembre 2026 | Paper completo: nuova struttura, nuova grafica, schede da stampare |
| 1.2.3 | 27 dicembre 2026 | Documento breve: descrizione del prototipo |
| 1.2.2 | 27 dicembre 2026 | Pagina iniziale centrata sull'applicazione; documenti raccolti in `approfondimenti` |
| 1.2.1 | 27 dicembre 2026 | Paper completo: aggiornamento delle fonti |
| 1.2.0 | 27 dicembre 2026 | Applicazione: demo guidata, interfaccia più essenziale, modalità scura |
| 1.1.0 | 27 dicembre 2026 | Presentazione in PDF; codice dell'applicazione in una cartella dedicata |
| 1.0.0 | 27 dicembre 2026 | Prima versione completa |
