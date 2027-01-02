# Doppia Firma

**Che cos'è.** Un metodo, con un'applicazione web dimostrativa, per usare bene l'intelligenza artificiale in una società di consulenza.

**Come funziona.** Ogni documento che il cliente userà per decidere ha due firme. Chi prepara la bozza controlla richiesta, dati e fonti, e firma. Chi conosce il cliente corregge o conferma il contenuto, e firma. La regola vale con o senza AI: conta il peso del documento, non lo strumento.

**A che cosa serve.** A trovare gli errori prima della consegna, a sapere sempre chi risponde del documento e a riutilizzare le correzioni nei lavori successivi.

## [Apri l'applicazione](https://ptrcccni03-afk.github.io/doppia-firma/)

Funziona da computer e da telefono, in chiaro e in scuro, senza installazione. Una demo guidata di circa due minuti mostra l'intero percorso.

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
  <img src="docs/immagini/schema-metodo-chiaro.png" width="100%" alt="I cinque passi: Pilota e Garante scrivono che cosa si aspettano; l'AI prepara una bozza con le fonti, partendo da regole e richieste già riuscite; il Pilota firma; il Garante sceglie e firma; la correzione confermata avvisa chi prepara i documenti successivi.">
</picture>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="docs/immagini/firme-scuro.png">
  <img src="docs/immagini/firme-chiaro.png" width="100%" alt="Le firme di Anna, il Pilota, e di Marco, il Garante, unite da un sigillo. Il Pilota risponde di come è stata usata l'AI, il Garante risponde del giudizio davanti al cliente.">
</picture>

| Ruolo | Responsabilità |
|---|---|
| **Pilota** | Scrive che cosa si aspetta, prepara la bozza e risponde di richiesta, dati e fonti. Se non è d'accordo con una correzione, può obiettare. |
| **Garante** | Risponde del giudizio ed è l'unico riferimento per il cliente. Scrive che cosa si aspetta prima di leggere; poi corregge, conferma o rimanda, e scrive perché. |
| **Referente AI** | Prepara l'Officina, l'incontro periodico sulle correzioni, e pubblica le regole confermate. Non decide da solo. |

I ruoli seguono la competenza, non l'età: con l'esperienza un Pilota diventa Garante. Una correzione confermata da altri due Garanti diventa una regola comune: avvisa, non vieta, e chi fa un'eccezione scrive perché. Regole e richieste pronte formano un assistente condiviso, che cerca e prepara ma non decide.

## La demo, in sei tappe

1. Scegliere «Comincia la demo guidata». **Anna**, il Pilota, scrive che cosa si aspetta e chiede la bozza di una lista di mercati.
2. Anna rilegge la bozza, apre le fonti, risponde sul dato da controllare; poi firma e manda a Marco.
3. **Marco**, il Garante, scrive che cosa si aspetta e solo dopo vede la bozza. Sul punto che non coincide decide: toglierlo o tenerlo, e perché. La scelta è la firma.
4. La pagina per il cliente dice che cosa ha fatto l'AI, che cosa hanno fatto le persone e chi è il riferimento.
5. In Officina **Luca**, il Referente AI, segna le conferme di Sara ed Elena: la correzione diventa una regola comune.
6. La lista successiva, per il cliente Vela, arriva con la correzione già segnata: decide sempre una persona.

Una guida dice a ogni tappa chi si sta impersonando e che cosa fare. Le spiegazioni si aprono dal simbolo «i». Un clic sul logo riporta alla pagina iniziale.

## Che cosa si può fare nell'applicazione

- **Chiedere un documento**: lista di mercati, proposta, relazione di avanzamento, scheda opportunità o traccia per un primo incontro.
- **Proteggere i dati**: importi, contatti e nomi riconosciuti vengono tolti dalla richiesta; contratti, stipendi e dati riservati fermano l'uso dell'AI.
- **Controllare**: le fonti si aprono una per una; un dato stimato o proposto dall'AI chiede una risposta. Se resta senza, il cliente lo legge come stima o da confermare.
- **Rivedere e firmare**: l'applicazione mette in evidenza il punto da decidere e registra ogni correzione, con il nome di chi l'ha fatta. Senza un perché la seconda firma non parte; nella demo ce n'è già uno d'esempio, e si può cambiare.
- **Consegnare al cliente**: una pagina da stampare o condividere, con il contributo dell'AI e il riferimento per il cliente.
- **Riutilizzare le correzioni**: quelle confermate diventano regole comuni per le bozze successive, nel loro ambito.
- **Misurare il valore**: copertura, qualità, tempo netto e beneficio percepito. Usare più AI non è mai un obiettivo.

## Avvertenze

- È un prototipo didattico. Nessun sistema di AI è collegato: le bozze sono già scritte e non seguono i dettagli della richiesta. Se si nomina un altro paese, l'applicazione lo dice.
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
| 1.5.1 | 2 gennaio 2027 | Applicazione, dopo l'ultima revisione: la guida arriva in fondo anche scegliendo «Solo Faro»; al telefono «Da verificare» resta nello schermo; quattro testi più chiari. Paper finale e paper completo aggiornati |
| 1.5.0 | 1 gennaio 2027 | Applicazione, dopo una prova d'uso simulata: la seconda firma vuole un perché, scritto da chi firma; prima di vedere la bozza ognuno scrive che cosa si aspetta; i dati da controllare chiedono una risposta e le fonti si aprono; un avviso se la richiesta parla di un altro paese; tre livelli, supplente, consegna vicina e scadenza delle regole in vista. Documenti e immagini aggiornati |
| 1.4.0 | 31 dicembre 2026 | Metodo rivisto: le due firme dipendono dal peso del documento, con o senza AI; richieste pronte e assistente condiviso; percorso da Pilota a Garante; costo e condizioni per fermarsi; informazione al cliente in linea con la legge 132/2025. Applicazione, documenti e immagini aggiornati |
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
