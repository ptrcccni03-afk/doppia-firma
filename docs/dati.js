/* Doppia Firma · dati della demo.
   Persone, clienti, numeri e fonti sono inventati. I clienti hanno un nome in codice, come prevede il metodo. */

/* ---------- persone ----------
   settori e lavori dicono su che cosa una persona può fare da Garante. Il ruolo segue la competenza, non l’età. */
const PERSONE = {
  anna:  { n: 'Anna',  r: 'consulente junior',    fa: 'Usa l’AI ogni giorno.',                      settori: [], lavori: {} },
  marco: { n: 'Marco', r: 'consulente senior',    fa: 'Conosce i mercati esteri e le macchine.',    settori: ['macchine', 'edilizia'], lavori: { mercati: 2, opportunita: 2, relazione: 2, proposta: 1 } },
  sara:  { n: 'Sara',  r: 'consulente collegata', fuori: 'consulente', fa: 'Conosce la vendita e gli alimentari.',       settori: ['alimentare'], lavori: { proposta: 2, relazione: 1, mercati: 1, opportunita: 1 } },
  elena: { n: 'Elena', r: 'direzione',            fa: 'Firma quando manca un altro esperto.',       settori: [], lavori: { mercati: 1, opportunita: 1, relazione: 1, proposta: 1 } },
  luca:  { n: 'Luca',  r: 'Referente AI',         fa: 'Prepara l’Officina e pubblica le regole. Non firma e non comanda.', settori: [], lavori: {} }
};

const SETTORI = { macchine: 'macchine e impianti', alimentare: 'alimentare', edilizia: 'edilizia' };

const CLIENTI = {
  faro:   { n: 'Faro',   fa: 'macchine per imballaggio',  settore: 'macchine',   vuole: 'Cerca i primi distributori fuori dall’Italia.' },
  vela:   { n: 'Vela',   fa: 'linee di imbottigliamento', settore: 'macchine',   vuole: 'Vuole vendere alle cantine in Grecia.' },
  olmo:   { n: 'Olmo',   fa: 'conserve alimentari',       settore: 'alimentare', vuole: 'Riceve richieste dalla Germania e risponde a una su tre.' },
  quarzo: { n: 'Quarzo', fa: 'ceramica per l’edilizia',   settore: 'edilizia',   vuole: 'Sta entrando nei cantieri in Austria.' }
};

/* ---------- tipi di lavoro ----------
   La domanda è una sola: il cliente lo userà per decidere? Se sì, servono due firme. */
const TIPI = {
  mercati:     { n: 'Lista di mercati',         tutti: 'tutte le liste di mercati', un: 'una lista di mercati',         giorni: 5, re: /\b(mercat\w*|market(?:s| list| entry)?\b|paes[ei]|ester[oi]|export|esport\w*|distribut\w*)/i },
  proposta:    { n: 'Proposta',                 tutti: 'tutte le proposte',         un: 'una proposta',                 giorni: 4, re: /\b(propost\w*|proposal|offert\w*|vendit\w*|vendere)/i },
  relazione:   { n: 'Relazione di avanzamento', tutti: 'tutte le relazioni',        un: 'una relazione di avanzamento', giorni: 3, re: /\b(relazion\w*|status update|avanzament\w*|a che punto|report\w*|resocont\w*|aggiornament\w*)/i },
  opportunita: { n: 'Scheda opportunità',       tutti: 'tutte le opportunità',      un: 'una scheda opportunità',       giorni: 4, re: /\b(opportunit\w*|occasion\w*|fier[ae]|band[oi]|gar[ae])\b/i },
  traccia:     { n: 'Traccia per il primo incontro', tutti: 'tutti i primi incontri', un: 'una traccia per il primo incontro', giorni: 2, interno: true, re: /\b(tracci\w*|domand[ae]|scalett\w*|incontr\w*)/i }
};

/* Richieste che la demo riconosce ma non prepara: lo dice, invece di scambiarle per un altro lavoro. */
const FUORI = [
  { re: /\b(e-?mail|mail|messaggi\w*|whatsapp|letter[ae]|post|linkedin|social)\b/i, t: 'Mail, lettere e post qui non li preparo. Se il cliente li userà per decidere, servono due firme anche lì.' },
  { re: /\b(appunti|verbal\w*|riassu\w*|promemoria|not[ae]|ordine del giorno)\b/i, t: 'Appunti e verbali restano in azienda, senza firme. Qui però non li preparo.' },
  { re: /\b(preventiv\w*|fattur\w*|listin\w*)\b/i, t: 'Preventivi e fatture si fanno a parte, senza AI.' },
  { re: /\b(presentazion\w*|slide|traduc\w*|translat\w*|traduzion\w*|brochure|competitor|concorren\w*)\b/i, t: 'Questo non lo so ancora preparare.' }
];

/* Richieste già scritte: se ne mostrano tre, fra quelle che non sono ancora diventate un lavoro. */
const PRONTI = [
  { tipo: 'mercati', cl: 'faro' },
  { tipo: 'relazione', cl: 'olmo' },
  { tipo: 'proposta', cl: 'quarzo' },
  { tipo: 'traccia', cl: 'vela' },
  { tipo: 'proposta', cl: 'faro' },
  { tipo: 'mercati', cl: 'vela' }
];

/* La richiesta con cui comincia la demo: ha dentro un importo e un nome, così si vede che l’app li toglie. */
const DEMO = 'Lista di mercati per Faro. Budget 40.000 euro, me l’ha chiesta Paolo Riva.';

/* ---------- correzioni che possono diventare regole ----------
   t la regola · perche la ragione · amb dove vale */
const LEZIONI = {
  assistenza: { t: 'Senza assistenza sul posto, un paese non entra nella prima lista.', perche: 'Una macchina ferma costa più di una macchina cara.', tipo: 'mercati', amb: { settore: 'macchine' } },
  ricetta:    { t: 'Se un paese obbliga a cambiare ricetta, non entra nella prima lista.', perche: 'Una ricetta nuova vuol dire analisi, etichette e mesi di attesa.', tipo: 'mercati', amb: { settore: 'alimentare' } },
  posa:       { t: 'Senza posatori sul posto, un paese non entra nella prima lista.', perche: 'Un materiale posato male torna indietro come reclamo.', tipo: 'mercati', amb: { settore: 'edilizia' } },
  promessa:   { t: 'In una proposta promettiamo il nostro lavoro, non il risultato del cliente.', perche: 'Il risultato dipende anche dal mercato, e una promessa mancata costa la fiducia.', tipo: 'proposta', amb: {} },
  ritardo:    { t: 'Un ritardo si chiama ritardo e va fra i rischi.', perche: 'Il cliente perdona un ritardo, non una sorpresa.', tipo: 'relazione', amb: {} },
  sede:       { t: 'Prima si sente la nostra sede più vicina, poi si scrive al contatto.', perche: 'Chi è sul posto conosce le persone. Una mail a freddo può chiudere la porta.', tipo: 'opportunita', amb: {} }
};

/* Regole comuni già in uso. Ognuna ha un autore, un ambito e un mese in cui si rivede. */
const REGOLE = [
  { k: 'ricetta',    ...LEZIONI.ricetta, da: 'sara', nata: 'L-037', stato: 'attesa', usi: 0, rev: 3 },
  { k: 'sede',       ...LEZIONI.sede, da: 'marco', stato: 'vale', usi: 5, rev: 2 },
  { k: 'budget',     t: 'Di budget si parla dopo aver capito il bisogno, non al primo incontro.', perche: 'Chiesto troppo presto, chiude il discorso.', tipo: 'traccia', amb: {}, da: 'sara', stato: 'vale', usi: 9, rev: 2 },
  { k: 'esclusiva',  t: 'Se un distributore chiede l’esclusiva, prima si controlla quali zone copre davvero.', perche: 'Un’esclusiva su una zona non servita blocca il mercato.', tipo: 'proposta', amb: { nome: 'accordi con i distributori' }, da: 'marco', stato: 'vale', usi: 6, rev: 3 },
  { k: 'telefonata', t: 'Un «ci pensiamo» dopo la proposta si chiarisce con una telefonata, non con un’altra mail.', perche: 'A voce il dubbio vero viene fuori.', tipo: 'proposta', amb: { nome: 'trattative aperte' }, da: 'sara', stato: 'vale', usi: 4, rev: 3 },
  { k: 'richiesta',  t: 'Una relazione chiude con una sola richiesta, e con una data.', perche: 'Se chiediamo tre cose insieme, il cliente non ne fa nessuna.', tipo: 'relazione', amb: {}, da: 'elena', stato: 'vale', usi: 4, rev: 2 },
  { k: 'fiera',      t: 'Una fiera serve solo se gli incontri sono già fissati prima di partire.', perche: 'Allo stand passa chi capita, non chi compra.', tipo: 'opportunita', amb: { nome: 'fiere all’estero' }, da: 'marco', stato: 'rivedere', usi: 3, rev: 0 }
];

/* ---------- documenti ----------
   Un documento è un elenco di blocchi:
     h  titolo · p  paragrafo · tab  tabella (th, tr) · li  elenco (num: numerato)
     f  numeri delle fonti (estratti: che cosa dice ognuna, quando si apre) · poi  testo dopo la correzione · via  riga o punto che la correzione toglie
     regola  chiave della regola comune che ha portato lì quel testo · prima  testo che la regola sostituisce
   dubbio: dove l’AI è meno sicura (b blocco, r riga), la domanda, le due risposte. cliente: come lo si dice al cliente. se: «se lo togli…».
   idea: che cosa pensava il Pilota prima di usare l’AI · attesa: che cosa si aspetta il Garante prima di leggere.
   resta: un perché d’esempio per chi lascia il testo com’è. Si vede nel campo prima di firmare, mai dopo.
   note: i dati da controllare. Ognuna chiede una risposta: si lo lascia (conSi, se il testo cambia), no lo toglie (con, nella cella c). dopo: come si racconta la risposta.
   Finché nessuno risponde il documento lo dichiara (resta: con quali parole), così lo sa anche il cliente; dillo: come glielo si spiega in fondo alla pagina. d(n) e m(n) danno il giorno e il mese a partire dalla bozza, il(n) aggiunge l’articolo, chiude(n) conta da oggi. */
const ASSISTENZA = 'Contano tre cose: quanto cresce la domanda, quanto è difficile entrare e chi installa e ripara le macchine sul posto.';

const mercati = o => ({
  titolo: 'Da quali mercati partire', sotto: o.sotto,
  blocchi: [
    { p: o.breve, poi: o.poi, f: [1, 2] },
    { h: 'I paesi a confronto' },
    { th: ['Paese', 'Domanda', 'Ostacolo principale', o.colonna], tr: o.paesi, via: 3, f: [1, 2, 3] },
    { h: 'Come abbiamo scelto' },
    { p: o.come, f: [1, 2] },
    { h: 'Prossimi passi' },
    { li: o.passi, num: true, via: 3 }
  ],
  fonti: o.fonti, estratti: o.estratti,
  dubbio: { b: 2, r: 3, no: 'Toglilo e firma', si: 'Tienilo e firma', ...o.dubbio },
  note: o.note, idea: o.idea, attesa: o.attesa
});

const proposta = o => ({
  titolo: o.titolo, sotto: 'Proposta di lavoro, sei mesi',
  blocchi: [
    { p: o.breve, f: o.f },
    { h: 'Che cosa faremo' },
    { th: ['Fase', 'Quando', 'Che cosa ricevete'], tr: o.fasi, f: [2, 3] },
    { h: 'Che cosa potete aspettarvi' },
    { p: o.promessa, poi: o.poi, f: [3] },
    ...(o.extra || []),
    { h: 'Che cosa serve da voi' },
    { li: o.serve },
    { p: 'Il preventivo vi arriva a parte, in un foglio separato.' }
  ],
  fonti: [...o.fonti, 'Progetti simili seguiti da noi, ultimi due anni'],
  estratti: [...o.estratti, 'I primi risultati sono arrivati fra il quinto e il nono mese. Il numero di incontri cambia ogni volta.'],
  dubbio: {
    b: 4, chiede: o.chiede, t: 'La bozza promette un risultato che non dipende solo da noi.', no: 'Correggila e firma', si: 'Lasciala e firma', k: 'promessa', se: 'la correggi', resta: 'I primi contatti hanno già detto di sì a voce.',
    fatto: 'ha corretto la promessa sul risultato', tenuto: 'ha confermato la promessa sul risultato',
    cliente: { togli: 'ha corretto la bozza dell’AI, che prometteva un risultato: quello non dipende solo da noi.', tieni: 'ha confermato la promessa sul risultato, sapendo che non dipende solo da noi.' }
  },
  note: [{ b: 2, r: 1, t: `Il numero di ${o.fasi[1][0].toLowerCase()} è una stima dell’AI: per questo c’è scritto «circa».`, si: 'Va bene', no: 'Togli il numero', c: 2, con: o.fasi[1][2].replace(/^Circa \S+ (\w)/, (_, x) => x.toUpperCase()), resta: 'circa', dillo: 'Dove leggete «circa», il numero è una sua stima, da confermare.',
    dopo: ['ha lasciato «circa» accanto al numero', 'ha tolto il numero stimato'] }],
  idea: 'Sei mesi in tre fasi, con un risultato chiaro alla fine.', attesa: 'Che cosa facciamo e in che ordine. Nessuna promessa che non dipende da noi.'
});

const FATTE = 'Due attività su quattro sono finite, una è in corso.';
const relazione = o => ({ d, m, il }) => ({
  titolo: `${o.paese}: a che punto siamo`, sotto: `Relazione di avanzamento, ${m(0)}`,
  blocchi: [
    { p: `${o.breve}. ${FATTE}`, poi: `${o.breve}, ma ${o.ma}. ${FATTE}`, f: [1] },
    { h: 'Le attività' },
    { th: ['Attività', 'Stato', 'Fine'], tr: o.attivita.map(([a, s, n]) => [a, s, d(n)]), f: [1, 3] },
    { h: 'Da tenere d’occhio' },
    { p: o.piano, poi: o.chiaro(il), f: [2] },
    { h: 'Che cosa vi chiediamo' },
    { p: `Confermare ${o.chiediamo}. Vi proponiamo di farlo entro ${il(10)}, data da confermare.` }
  ],
  fonti: [`Piano delle attività, ${d(-1)}`, `${o.mail[0]}, ${d(o.mail[1])}`, `${o.verbale[0]}, ${d(o.verbale[1])}`],
  estratti: ['Due attività finite, una in corso, una da iniziare. Le date sono quelle della tabella.', o.mail[2], `${o.verbale[2]} Di una data per la conferma non si parla.`],
  dubbio: {
    b: 4, chiede: 'Il ritardo resta scritto così?', t: o.dubbio, no: 'Correggilo e firma', si: 'Lascialo e firma', k: 'ritardo', se: 'lo correggi', resta: 'Ho già chiamato il cliente: il ritardo lo conosce.',
    fatto: 'ha scritto il ritardo fra i rischi', tenuto: 'ha lasciato il testo della bozza',
    cliente: { togli: 'ha scritto chiaro il rischio, che la bozza dell’AI lasciava in ombra.', tieni: `ha lasciato il testo della bozza, sapendo che ${o.ma}.` }
  },
  note: [{ b: 6, t: `La data l’ha proposta l’AI: nel ${o.verbale[0].split(' ')[0].toLowerCase()} non c’è. Va bene?`, si: 'Va bene', no: 'Togli la data', resta: 'data da confermare', dillo: 'La data da confermare è una sua proposta.',
    conSi: `Confermare ${o.chiediamo}. Vi proponiamo di farlo entro ${il(10)}.`, con: `Confermare ${o.chiediamo}. La data la scegliamo insieme.`,
    dopo: ['ha confermato la data proposta dall’AI', 'ha tolto la data proposta dall’AI'] }],
  idea: 'Il lavoro procede: due attività finite, una in corso.', attesa: 'Che cosa è in ritardo, e che cosa facciamo se non si sblocca.'
});

const opportunita = o => ({ m, chiude }) => ({
  titolo: o.titolo, sotto: 'Scheda dell’opportunità',
  blocchi: [
    { p: `${o.avviso(m)} ${o.entro} ${chiude(o.giorni)}.`, f: [1] },
    { h: 'Perché può interessarvi' },
    { p: o.perche, f: [1, 2] },
    { h: 'Che cosa chiedono, a che punto siete' },
    { th: ['Requisito', 'Voi', 'Da fare'], tr: o.requisiti, f: [1, 2] },
    { h: 'Quanto vi impegna' },
    { li: o.impegno },
    { h: 'Primo passo' },
    { p: o.passo, poi: o.poi }
  ],
  fonti: o.fonti, estratti: o.estratti,
  dubbio: {
    b: 8, chiede: 'Il primo passo resta questo?', t: 'Una mail a freddo a chi non ci conosce può bruciare l’occasione.', no: 'Cambialo e firma', si: 'Tienilo e firma', k: 'sede', se: 'lo cambi', resta: 'Chi riceve la mail ci conosce già, e il tempo è poco.',
    fatto: 'ha cambiato il primo passo: prima si sente la sede più vicina', tenuto: 'ha confermato il primo passo',
    cliente: { togli: 'ha cambiato il primo passo: chi è sul posto conosce le persone, quindi sentiamo prima la nostra sede.', tieni: 'ha confermato il primo passo: scriviamo subito, senza sentire prima la nostra sede.' }
  },
  note: [{ b: 2, ...o.nota }],
  idea: 'Può interessare. Chiude fra poche settimane: meglio muoversi subito.', attesa: 'Chi conosciamo già sul posto, prima di scrivere a uno sconosciuto.'
});

const DOCUMENTI = {
  mercati: {
    faro: mercati({
      sotto: 'Prima lista di paesi per le macchine da imballaggio',
      idea: 'Partirei dalla Polonia, perché è vicina. Poi un paese che cresce molto.',
      attesa: 'Polonia e Marocco. Solo paesi dove qualcuno sa riparare le macchine.',
      breve: 'Quattro paesi meritano uno studio nei prossimi tre mesi. La Polonia è la più facile da seguire da vicino. Il Vietnam è quello che cresce di più.',
      poi: 'Tre paesi meritano uno studio nei prossimi tre mesi. La Polonia è la più facile da seguire da vicino.',
      colonna: 'Assistenza sul posto',
      paesi: [
        ['Polonia', '+6% l’anno', 'Molti concorrenti', 'Sì, officina partner'],
        ['Marocco', '+9% l’anno, stima', 'Certificazione: circa 4 mesi', 'Sì, un tecnico'],
        ['Canada', '+4% l’anno', 'Norme diverse fra province', 'Sì, officina partner'],
        ['Vietnam', '+14% l’anno', 'Concorrenza sul prezzo', 'Nessuna']],
      come: ASSISTENZA,
      passi: ['Polonia: incontrare due distributori entro due mesi.', 'Marocco: chiedere tempi e costi della certificazione.', 'Canada: scegliere una provincia da cui partire.', 'Vietnam: cercare un agente e un’officina.'],
      fonti: ['Flussi commerciali, macchine per imballaggio, ultimi tre anni', 'Elenco dei centri di assistenza, ricevuto da Faro', 'Schede paese su norme e certificazioni'],
      estratti: ['Crescita media all’anno: Polonia 6%, Canada 4%, Vietnam 14%. Per il Marocco il dato non c’è.', 'Polonia e Canada: un’officina partner. Marocco: un tecnico. Vietnam: nessuno.', 'Polonia: molti concorrenti. Marocco: certificazione in circa quattro mesi. Canada: norme diverse fra province. Vietnam: si vince sul prezzo.'],
      dubbio: { chiede: 'Il Vietnam resta nella lista?', t: 'Il Vietnam ha domanda alta, ma nessuna assistenza sul posto.', se: 'lo togli', k: 'assistenza', resta: 'È una lista di paesi da studiare: in tre mesi vediamo se si può formare un’officina.', fatto: 'ha tolto il Vietnam dalla prima lista', tenuto: 'ha lasciato il Vietnam nella lista',
        cliente: { togli: 'ha tolto il Vietnam dalla prima lista, anche se cresce più degli altri: sul posto nessuno può riparare le macchine.', tieni: 'ha lasciato il Vietnam nella lista, sapendo che sul posto nessuno può ancora riparare le macchine.' } },
      note: [{ b: 2, r: 1, t: 'Marocco: la crescita è una stima dell’AI, non un dato.', si: 'Va bene', no: 'Togli il numero', c: 1, con: 'Da verificare', resta: 'stima', dillo: 'Dove leggete «stima», il numero è suo, da confermare.', dopo: ['ha lasciato «stima» accanto al numero', 'ha tolto il numero senza fonte'] }]
    }),
    vela: mercati({
      sotto: 'Prima lista di paesi per le linee di imbottigliamento',
      idea: 'Partirei dalla Grecia, dove ci sono già due tecnici. Poi un paese che cresce molto.',
      attesa: 'Grecia e Cile. Solo paesi dove qualcuno sa riparare le linee.',
      breve: 'In quattro paesi cantine e birrifici stanno comprando linee nuove. La Grecia è la più facile da raggiungere. Il Perù è quello che cresce di più.',
      poi: 'In tre paesi cantine e birrifici stanno comprando linee nuove. La Grecia è la più facile da raggiungere.',
      colonna: 'Assistenza sul posto',
      paesi: [
        ['Grecia', '+5% l’anno', 'Ordini piccoli', 'Sì, due tecnici formati'],
        ['Cile', '+8% l’anno', 'Concorrenti già forti', 'Con un partner'],
        ['Romania', '+7% l’anno', 'Pagamenti lenti, in due casi', 'Sì, officina partner'],
        ['Perù', '+13% l’anno', 'Tempi lunghi in dogana', 'Nessuna']],
      come: ASSISTENZA,
      passi: ['Grecia: visitare tre cantine entro due mesi.', 'Cile: fissare con il partner i tempi di intervento.', 'Romania: chiedere garanzie sui pagamenti.', 'Perù: cercare un importatore e un tecnico.'],
      fonti: ['Flussi commerciali, linee di imbottigliamento, ultimi tre anni', 'Elenco dei tecnici formati, ricevuto da Vela', 'Schede paese su dogane e pagamenti'],
      estratti: ['Crescita media all’anno: Grecia 5%, Cile 8%, Romania 7%, Perù 13%.', 'Grecia: due tecnici formati. Romania: un’officina partner. Cile: un partner locale. Perù: nessuno.', 'Grecia: ordini piccoli. Cile: concorrenti già forti. Romania: pagamenti lenti, ma i casi sono solo due. Perù: tempi lunghi in dogana.'],
      dubbio: { chiede: 'Il Perù resta nella lista?', t: 'Il Perù ha domanda alta, ma nessuna assistenza sul posto.', se: 'lo togli', k: 'assistenza', resta: 'Il passo successivo è proprio cercare un tecnico: in tre mesi sapremo se c’è.', fatto: 'ha tolto il Perù dalla prima lista', tenuto: 'ha lasciato il Perù nella lista',
        cliente: { togli: 'ha tolto il Perù dalla prima lista, anche se cresce più degli altri: sul posto nessuno può riparare le linee.', tieni: 'ha lasciato il Perù nella lista, sapendo che sul posto nessuno può ancora riparare le linee.' } },
      note: [{ b: 2, r: 2, t: 'Romania: i pagamenti lenti vengono da due soli casi.', si: 'Va bene', no: 'Togli il dato', c: 2, con: 'Da verificare', resta: 'in due casi', dopo: ['ha lasciato il dato, con scritto «in due casi»', 'ha tolto il dato sui pagamenti'] }]
    }),
    olmo: mercati({
      sotto: 'Prima lista di paesi per le conserve',
      idea: 'Partirei dalla Germania, da dove arrivano già richieste.',
      attesa: 'Germania e Canada. Solo paesi dove le ricette vanno bene così.',
      breve: 'Quattro paesi comprano già conserve italiane di fascia alta. La Germania è la più vicina. Il Giappone è quello che cresce di più.',
      poi: 'Tre paesi comprano già conserve italiane di fascia alta. La Germania è la più vicina.',
      colonna: 'Ricette ed etichette',
      paesi: [
        ['Germania', '+3% l’anno', 'Prezzi bassi, da un solo listino', 'Vanno bene così'],
        ['Canada', '+6% l’anno', 'Etichette in due lingue', 'Cambia solo l’etichetta'],
        ['Svezia', '+4% l’anno', 'Pochi importatori', 'Cambia solo l’etichetta'],
        ['Giappone', '+10% l’anno', 'Controlli lunghi all’arrivo', 'Due ricette da cambiare']],
      come: 'Contano tre cose: quanto cresce la domanda, quanto è difficile entrare e se il prodotto può partire così com’è.',
      passi: ['Germania: contattare cinque negozi specializzati entro un mese.', 'Canada: preparare l’etichetta in due lingue.', 'Svezia: scegliere un importatore.', 'Giappone: far analizzare le due ricette.'],
      fonti: ['Flussi commerciali, conserve vegetali, ultimi tre anni', 'Ricette ed etichette, ricevute da Olmo', 'Schede paese su etichette e controlli'],
      estratti: ['Crescita media all’anno: Germania 3%, Canada 6%, Svezia 4%, Giappone 10%.', 'Per la Germania va bene tutto. Per Canada e Svezia cambia solo l’etichetta. Per il Giappone vanno cambiate due ricette.', 'Germania: prezzi bassi, da un solo listino. Canada: etichette in due lingue. Svezia: pochi importatori. Giappone: controlli lunghi all’arrivo.'],
      dubbio: { chiede: 'Il Giappone resta nella lista?', t: 'Il Giappone cresce molto, ma obbliga a cambiare due ricette.', se: 'lo togli', k: 'ricetta', resta: 'Olmo è disposta a cambiare due ricette, se gli ordini ci sono.', fatto: 'ha tolto il Giappone dalla prima lista', tenuto: 'ha lasciato il Giappone nella lista',
        cliente: { togli: 'ha tolto il Giappone dalla prima lista, anche se cresce più degli altri: obbliga a cambiare due ricette.', tieni: 'ha lasciato il Giappone nella lista, sapendo che obbliga a cambiare due ricette.' } },
      note: [{ b: 2, r: 0, t: 'Germania: i prezzi vengono da un solo listino.', si: 'Va bene', no: 'Togli il dato', c: 2, con: 'Da verificare', resta: 'da un solo listino', dopo: ['ha lasciato il dato, con scritto «da un solo listino»', 'ha tolto il dato sui prezzi'] }]
    }),
    quarzo: mercati({
      sotto: 'Prima lista di paesi per la ceramica da costruzione',
      idea: 'Partirei dall’Austria, dove i posatori sono già formati.',
      attesa: 'Austria e Francia. Solo paesi con posatori formati.',
      breve: 'Quattro paesi hanno cantieri adatti ai vostri prodotti. L’Austria è la più facile da servire. Gli Emirati sono il mercato che cresce di più.',
      poi: 'Tre paesi hanno cantieri adatti ai vostri prodotti. L’Austria è la più facile da servire.',
      colonna: 'Posatori sul posto',
      paesi: [
        ['Austria', '+3% l’anno', 'Mercato piccolo', 'Sì, già formati'],
        ['Francia', '+2% l’anno', 'Produttori locali forti', 'Sì, già formati'],
        ['Canada', '+5% l’anno', 'Trasporto lungo, costo da calcolare', 'Con un partner'],
        ['Emirati', '+11% l’anno', 'Gare con tempi lunghi', 'Nessuno']],
      come: 'Contano tre cose: quanto cresce la domanda, quanto è difficile entrare e chi posa il materiale sul posto.',
      passi: ['Austria: incontrare due imprese di costruzione entro un mese.', 'Francia: capire dove i produttori locali sono più deboli.', 'Canada: calcolare il costo del trasporto.', 'Emirati: cercare un’impresa di posa.'],
      fonti: ['Flussi commerciali, piastrelle e rivestimenti, ultimi tre anni', 'Elenco dei posatori formati, ricevuto da Quarzo', 'Schede paese su gare e trasporti'],
      estratti: ['Crescita media all’anno: Austria 3%, Francia 2%, Canada 5%, Emirati 11%.', 'Austria e Francia: posatori già formati. Canada: un partner. Emirati: nessuno.', 'Austria: mercato piccolo. Francia: produttori locali forti. Emirati: gare con tempi lunghi. Canada: trasporto lungo, il costo non è indicato.'],
      dubbio: { chiede: 'Gli Emirati restano nella lista?', t: 'Gli Emirati hanno domanda alta, ma nessuno che posi il materiale.', no: 'Toglili e firma', si: 'Tienili e firma', se: 'li togli', k: 'posa', simile: 'assistenza', resta: 'Un’impresa di posa si può formare: prima vediamo quanto vale il mercato.', fatto: 'ha tolto gli Emirati dalla prima lista', tenuto: 'ha lasciato gli Emirati nella lista',
        cliente: { togli: 'ha tolto gli Emirati dalla prima lista, anche se crescono più degli altri: sul posto nessuno può posare il materiale.', tieni: 'ha lasciato gli Emirati nella lista, sapendo che sul posto nessuno può ancora posare il materiale.' } },
      note: [{ b: 2, r: 2, t: 'Canada: l’AI non ha trovato il costo del trasporto, e lo scrive.', si: 'Va bene', resta: 'costo da calcolare', dopo: ['ha lasciato scritto «costo da calcolare»'] }]
    })
  },

  proposta: {
    faro: proposta({
      titolo: 'Trovare due distributori in Polonia', f: [1],
      breve: 'Faro vende bene in Italia, ma non ha ancora distributori all’estero. Vi proponiamo sei mesi di lavoro per trovarne due in Polonia e partire bene.',
      fasi: [['Scelta', 'Mese 1', 'Elenco di 12 distributori, con punti forti e deboli'], ['Incontri', 'Mesi 2-4', 'Circa sei incontri, con un resoconto per ciascuno'], ['Accordo', 'Mesi 5-6', 'Due bozze di accordo e il piano per l’assistenza']],
      promessa: 'Garantiamo due accordi firmati entro sei mesi.',
      poi: 'Puntiamo a due accordi entro sei mesi. La firma non dipende solo da noi: ogni mese vi diremo a che punto siamo.',
      extra: [{ p: 'Se un distributore chiederà l’esclusiva, prima controlleremo quali zone copre davvero.', regola: 'esclusiva' }],
      serve: ['Una persona tecnica che risponda entro due giorni.', 'I manuali in inglese.', 'Una vostra persona agli incontri.'],
      chiede: 'La promessa dei due accordi resta così?',
      fonti: ['Vendite degli ultimi tre anni, ricevute da Faro', 'Elenco degli espositori, ultima fiera di settore'],
      estratti: ['In Italia le vendite crescono. All’estero ci sono solo ordini isolati: nessun distributore.', 'Dodici distributori polacchi trattano macchine per imballaggio.']
    }),
    vela: proposta({
      titolo: 'Vendere alle cantine in Grecia', f: [1, 2],
      breve: 'Le cantine greche stanno rinnovando gli impianti, e Vela ha già due tecnici formati sul posto. Vi proponiamo sei mesi di lavoro per arrivare alle prime offerte.',
      fasi: [['Scelta', 'Mese 1', 'Elenco di 15 cantine che stanno investendo'], ['Visite', 'Mesi 2-4', 'Circa sei visite, con un resoconto per ciascuna'], ['Offerte', 'Mesi 5-6', 'Testi e materiali per le prime tre offerte']],
      promessa: 'Garantiamo tre ordini entro sei mesi.',
      poi: 'Puntiamo a tre offerte entro sei mesi. L’ordine lo decide la cantina: ogni mese vi diremo a che punto siamo.',
      serve: ['Un tecnico disponibile per le visite.', 'Il catalogo in inglese.', 'I tempi di consegna aggiornati.'],
      chiede: 'La promessa dei tre ordini resta così?',
      fonti: ['Elenco dei tecnici formati, ricevuto da Vela', 'Elenco delle cantine, associazione di settore'],
      estratti: ['Grecia: due tecnici formati.', 'Quindici cantine greche hanno in programma impianti nuovi.']
    }),
    olmo: proposta({
      titolo: 'Entrare nei negozi in Germania', f: [1],
      breve: 'Olmo riceve già richieste dalla Germania, ma risponde a una su tre. Vi proponiamo sei mesi di lavoro per trasformarle in ordini regolari.',
      fasi: [['Scelta', 'Mese 1', 'Elenco di 20 negozi specializzati, con un contatto'], ['Incontri', 'Mesi 2-4', 'Circa otto incontri, con un resoconto per ciascuno'], ['Primi ordini', 'Mesi 5-6', 'Condizioni di vendita e aiuto sui primi ordini']],
      promessa: 'Garantiamo ordini regolari da cinque negozi entro sei mesi.',
      poi: 'Puntiamo a ordini regolari da cinque negozi entro sei mesi. La scelta spetta a loro: ogni mese vi diremo a che punto siamo.',
      serve: ['Una persona che risponda entro due giorni.', 'I listini aggiornati.', 'Dieci campioni per gli incontri.'],
      chiede: 'La promessa dei cinque negozi resta così?',
      fonti: ['Richieste ricevute dall’estero, inviate da Olmo', 'Elenco dei negozi specializzati, ultima fiera di settore'],
      estratti: ['Dalla Germania arrivano richieste tutti i mesi. Una su tre ha avuto risposta.', 'Venti negozi tedeschi specializzati, con un contatto ciascuno.']
    }),
    quarzo: proposta({
      titolo: 'Entrare nei cantieri in Austria', f: [1, 2],
      breve: 'In Austria si ristruttura molto, e i vostri posatori sono già formati. Vi proponiamo sei mesi di lavoro per arrivare al primo cantiere.',
      fasi: [['Scelta', 'Mese 1', 'Elenco di 10 imprese di costruzione'], ['Incontri', 'Mesi 2-4', 'Circa sei incontri, con un resoconto per ciascuno'], ['Cantiere di prova', 'Mesi 5-6', 'Accordo con un’impresa e materiali per i progettisti']],
      promessa: 'Assicuriamo il primo cantiere entro sei mesi.',
      poi: 'Puntiamo al primo cantiere entro sei mesi. Le imprese hanno i loro tempi: ogni mese vi diremo a che punto siamo.',
      serve: ['Un tecnico per le domande dei progettisti.', 'Le schede dei prodotti in tedesco.', 'Un campionario per gli incontri.'],
      chiede: 'La promessa sul cantiere resta così?',
      fonti: ['Elenco dei posatori formati, ricevuto da Quarzo', 'Permessi di costruzione in Austria, ultimi due anni'],
      estratti: ['Austria: posatori già formati.', 'Le ristrutturazioni aumentano da due anni. Dieci imprese seguono i lavori più grandi.']
    })
  },

  relazione: {
    faro: relazione({
      paese: 'Polonia', breve: 'Il lavoro sui distributori in Polonia procede', ma: 'uno dei tre incontrati non risponde',
      attivita: [['Elenco dei distributori', 'Fatto', -60], ['Primi tre incontri', 'Fatto', -32], ['Risposta dei distributori', 'In corso', 14], ['Visita nella vostra sede', 'Da iniziare', 35]],
      piano: 'Il secondo distributore risponderà a breve.',
      chiaro: il => `Rischio: il secondo distributore non risponde da quattro settimane. Se non lo fa entro ${il(14)}, passiamo al quarto dell’elenco.`,
      dubbio: 'Il distributore tace da quattro settimane. La bozza dice «risponderà a breve».',
      chiediamo: 'chi accoglierà i distributori nella vostra sede', mail: ['Ultima mail ai distributori', -28, 'Al secondo distributore abbiamo scritto quattro settimane fa. Non ha risposto.'], verbale: ['Resoconto degli incontri', -32, 'Tre distributori incontrati.']
    }),
    vela: relazione({
      paese: 'Grecia', breve: 'Il lavoro con le cantine in Grecia procede', ma: 'i manuali sono in ritardo di un mese',
      attivita: [['Elenco delle cantine', 'Fatto', -40], ['Prime tre visite', 'Fatto', -9], ['Manuali in greco', 'In corso', 20], ['Prima offerta', 'Da iniziare', 40]],
      piano: 'La traduzione dei manuali richiede qualche rifinitura.',
      chiaro: il => `Rischio: la traduzione dei manuali è in ritardo di un mese. Se non arriva entro ${il(20)}, la prima offerta non può partire.`,
      dubbio: 'La traduzione è in ritardo di un mese. La bozza parla di «qualche rifinitura».',
      chiediamo: 'chi controllerà i manuali tradotti', mail: ['Mail del traduttore', -3, 'I manuali saranno pronti con un mese di ritardo.'], verbale: ['Resoconto delle visite', -8, 'Tre cantine visitate.']
    }),
    olmo: relazione({
      paese: 'Germania', breve: 'Il lavoro con i negozi in Germania procede', ma: 'i campioni sono in ritardo di due settimane',
      attivita: [['Elenco dei negozi', 'Fatto', -38], ['Primi quattro incontri', 'Fatto', -9], ['Campioni per i negozi', 'In corso', 16], ['Primo ordine', 'Da iniziare', 30]],
      piano: 'I campioni sono quasi pronti.',
      chiaro: il => `Rischio: i campioni sono in ritardo di due settimane. Se non partono entro ${il(16)}, il primo ordine slitta di un mese.`,
      dubbio: 'I campioni sono in ritardo di due settimane. La bozza li dà per «quasi pronti».',
      chiediamo: 'chi spedirà i campioni', mail: ['Mail dalla vostra produzione', -3, 'I campioni partiranno con due settimane di ritardo.'], verbale: ['Resoconto degli incontri', -8, 'Quattro negozi incontrati.']
    }),
    quarzo: relazione({
      paese: 'Austria', breve: 'Il lavoro per entrare in Austria procede', ma: 'i certificati sono in ritardo di tre settimane',
      attivita: [['Scelta delle imprese', 'Fatto', -34], ['Campionario in tedesco', 'Fatto', -9], ['Certificati dei prodotti', 'In corso', 24], ['Cantiere di prova', 'Da iniziare', 45]],
      piano: 'Il laboratorio consegnerà i certificati con qualche giorno di margine.',
      chiaro: il => `Rischio: il laboratorio è in ritardo di tre settimane. Se i certificati non arrivano entro ${il(24)}, il cantiere di prova slitta di un mese.`,
      dubbio: 'Il laboratorio è in ritardo di tre settimane. La bozza parla di «qualche giorno di margine».',
      chiediamo: 'chi seguirà il cantiere di prova', mail: ['Mail del laboratorio', -3, 'I certificati arriveranno con tre settimane di ritardo.'], verbale: ['Verbale dell’ultimo incontro', -8, 'Il campionario in tedesco è pronto.']
    })
  },

  opportunita: {
    faro: opportunita({
      titolo: 'Fiera dell’imballaggio in Marocco', giorni: 34,
      avviso: m => `La fiera si tiene a Casablanca in ${m(4)} e apre uno spazio per nuovi espositori.`, entro: 'Le iscrizioni vanno inviate entro',
      perche: 'Cercate distributori fuori dall’Italia. Secondo il catalogo, all’ultima edizione ce n’erano quaranta che trattano macchine come le vostre.',
      requisiti: [['Una macchina da mostrare', 'Pronta', 'Prenotare il trasporto della più piccola'], ['Catalogo in francese', 'Manca', 'Tradurre quello in inglese'], ['Assistenza in Marocco', 'Un tecnico formato', 'Avvisarlo delle date']],
      impegno: ['Lo spazio più piccolo costa 6.000 euro, trasporto e viaggio esclusi.', 'Un tecnico in fiera per tre giorni.', { t: 'Sei incontri già fissati prima di partire.', regola: 'fiera' }],
      passo: 'Scriviamo subito all’organizzatore indicato nell’avviso.',
      poi: 'Sentiamo prima la nostra sede più vicina, che conosce l’organizzatore. Entro una settimana vi diciamo come muovervi.',
      nota: { t: 'Quaranta distributori: il numero viene dal catalogo, non da un controllo.', si: 'Va bene', no: 'Togli il numero', con: 'Cercate distributori fuori dall’Italia. All’ultima edizione c’erano distributori che trattano macchine come le vostre.', resta: 'secondo il catalogo', dopo: ['ha lasciato il numero, con scritto «secondo il catalogo»', 'ha tolto il numero dei distributori'] },
      fonti: ['Avviso dell’organizzatore', 'Catalogo degli espositori, ultima edizione'],
      estratti: ['Spazio per nuovi espositori a Casablanca: il più piccolo costa 6.000 euro. Servono una macchina da mostrare e il catalogo in francese.', 'Quaranta distributori di macchine per imballaggio. È l’elenco dell’edizione passata.']
    }),
    vela: opportunita({
      titolo: 'Cantine che rinnovano in Cile', giorni: 28,
      avviso: () => 'Un consorzio di cantine rinnova dodici linee di imbottigliamento.', entro: 'Le offerte vanno presentate entro',
      perche: 'Le linee richieste sembrano grandi come le vostre linee medie: è da confermare. Un partner può seguire le riparazioni.',
      requisiti: [['Assistenza in Cile', 'Con un partner', 'Mettere l’accordo per iscritto'], ['Offerta in spagnolo', 'Manca', 'Tradurre quella per la Grecia'], ['Consegna in otto mesi', 'Da confermare', 'Chiedere alla produzione']],
      impegno: ['Una persona per due settimane, per l’offerta.', 'Un viaggio di quattro giorni, se passate la prima scelta.'],
      passo: 'Scriviamo subito al presidente del consorzio.',
      poi: 'Sentiamo prima la nostra sede più vicina, che conosce il consorzio. Entro una settimana vi diciamo come muovervi.',
      nota: { t: 'Le quantità sono lette dall’avviso: vanno confermate.', si: 'Va bene', no: 'Togli il confronto', con: 'Un partner può seguire le riparazioni.', resta: 'è da confermare', dopo: ['ha lasciato scritto «è da confermare»', 'ha tolto il confronto fra le linee'] },
      fonti: ['Avviso del consorzio', 'Catalogo delle linee, ricevuto da Vela'],
      estratti: ['Dodici linee da rinnovare. Chiedono assistenza in Cile, offerta in spagnolo, consegna in otto mesi.', 'Le linee medie vanno bene, se le quantità dell’avviso sono giuste.']
    }),
    olmo: opportunita({
      titolo: 'Negozi di qualità in Canada', giorni: 55,
      avviso: () => 'Una catena di negozi cerca conserve di fascia alta.', entro: 'Le candidature vanno inviate entro',
      perche: 'Dal loro catalogo, la fascia di prezzo sembra la vostra. Gli ordini minimi sono piccoli.',
      requisiti: [['Etichette in inglese e francese', 'Mancano', 'Far preparare le due versioni'], ['Campioni di tre prodotti', 'Pronti', 'Scegliere i tre più richiesti'], ['Consegna in sei settimane', 'Da confermare', 'Chiedere allo spedizioniere']],
      impegno: ['Una persona per una settimana, per la candidatura.', 'Il costo delle etichette nuove, da chiedere allo studio grafico.'],
      passo: 'Scriviamo subito al responsabile degli acquisti.',
      poi: 'Sentiamo prima la nostra sede più vicina, che conosce la catena. Entro una settimana vi diciamo come muovervi.',
      nota: { t: 'La fascia di prezzo è dedotta dal loro catalogo.', si: 'Va bene', no: 'Togli la frase', con: 'Gli ordini minimi sono piccoli.', resta: 'sembra la vostra', dopo: ['ha lasciato scritto «sembra la vostra»', 'ha tolto la frase sui prezzi'] },
      fonti: ['Avviso e catalogo della catena', 'Listino, ricevuto da Olmo'],
      estratti: ['Conserve di fascia alta, ordini minimi piccoli. Chiedono etichette in inglese e francese, tre campioni, consegna in sei settimane.', 'I prezzi di Olmo sono di fascia alta. Quelli della catena qui non ci sono.']
    }),
    quarzo: opportunita({
      titolo: 'Scuole da ristrutturare in Austria', giorni: 47,
      avviso: () => 'Un bando finanzia la ristrutturazione di dodici scuole.', entro: 'Le domande vanno presentate entro',
      perche: 'Secondo il riassunto, il bando chiede rivestimenti come i vostri e premia chi ha posatori formati. Voi li avete.',
      requisiti: [['Un’impresa del posto come capofila', 'Manca', 'Sceglierne una fra quelle già incontrate'], ['Certificati dei prodotti', 'In arrivo', 'Aspettare il laboratorio'], ['Due cantieri simili già finiti', 'Pronti', 'Raccogliere foto e contatti']],
      impegno: ['Una persona per tre settimane, per i documenti.', 'Un posatore disponibile per il sopralluogo.'],
      passo: 'Scriviamo subito all’ufficio indicato nel bando.',
      poi: 'Sentiamo prima la nostra sede più vicina, che conosce le imprese del posto. Entro una settimana vi proponiamo il capofila.',
      nota: { t: 'Il bando è lungo 60 pagine: l’AI ha letto solo il riassunto, e lo scrive.', si: 'Va bene', resta: 'secondo il riassunto', dopo: ['ha lasciato scritto «secondo il riassunto»'] },
      fonti: ['Testo del bando, riassunto', 'Elenco dei posatori formati, ricevuto da Quarzo'],
      estratti: ['Dodici scuole. Servono un’impresa del posto come capofila, i certificati dei prodotti e due cantieri simili già finiti. Conta avere posatori formati.', 'Austria: posatori già formati.']
    })
  }
};

/* Lavoro verde: resta in azienda, non serve una seconda firma. La regola sul budget è già applicata. */
DOCUMENTI.traccia = Object.fromEntries(Object.entries(CLIENTI).map(([k, c]) => [k, {
  titolo: 'Domande per il primo incontro', sotto: `Traccia per noi, prima di vedere ${c.n}`,
  blocchi: [
    { p: `${c.n}: ${c.fa}. ${c.vuole}`, f: [1] },
    { h: 'Cinque domande' },
    { li: ['Quale prodotto vorreste vedere all’estero per primo?', 'Chi, in azienda, seguirebbe un cliente straniero?', 'Avete già risposto a richieste arrivate da fuori?', 'Che cosa vi ha fermato finora?',
      { t: 'Fra un anno, che cosa vi farebbe dire che ne è valsa la pena?', prima: 'Quanto volete spendere?', regola: 'budget' }], num: true, f: [2] },
    { h: 'Da ricordare' },
    { p: 'Ascoltare più che parlare, e segnare le parole che usano.' }
  ],
  fonti: ['Sito dell’impresa', 'Notizie pubbliche'], estratti: [`Di che cosa si occupa: ${c.fa}.`, 'Niente di nuovo che cambi le domande.']
}]));

/* Le opportunità con una scadenza, per la pagina Oggi e per quella dei clienti. */
const OPPORTUNITA = [
  { cl: 'vela', t: 'Cantine che rinnovano in Cile', giorni: 28 },
  { cl: 'faro', t: 'Fiera dell’imballaggio in Marocco', giorni: 34 },
  { cl: 'quarzo', t: 'Scuole da ristrutturare in Austria', giorni: 47 },
  { cl: 'olmo', t: 'Negozi di qualità in Canada', giorni: 55 }
];

/* ---------- lavori già presenti ----------
   ore: quante ore d’ufficio fa è successo. scelta: togli o tieni, come ha deciso il Garante.
   risposte: il Pilota ha già risposto sui dati da controllare. aperte: le fonti che ha aperto, se non sono tutte. */
const LAVORI = [
  { id: 'L-041', tipo: 'relazione', cl: 'vela', p: 'sara', g: 'marco', st: 'garante', ore: 4.3, firmaP: 3.4, aperte: [1, 2] },
  { id: 'L-040', tipo: 'proposta', cl: 'olmo', p: 'anna', g: 'sara', st: 'garante', ore: 6.6, firmaP: 5.8, risposte: true },
  { id: 'L-039', tipo: 'mercati', cl: 'quarzo', p: 'sara', g: 'elena', st: 'garante', ore: 12.4, firmaP: 11.6, risposte: true, passato: { da: 'marco', ore: 2.6 } },
  { id: 'L-038', tipo: 'relazione', cl: 'quarzo', p: 'sara', g: 'marco', st: 'bozza', ore: 17.2, firmaP: 16.5, rimando: { da: 'marco', t: 'La data del cantiere non torna. Sentite il laboratorio.', ore: 8.7 } },
  { id: 'L-037', tipo: 'mercati', cl: 'olmo', p: 'anna', g: 'sara', st: 'pronto', ore: 20.8, firmaP: 20.1, firmaG: 12.9, scelta: 'togli', risposte: true },
  { id: 'L-036', tipo: 'opportunita', cl: 'vela', p: 'marco', g: 'elena', st: 'pronto', ore: 25.5, firmaP: 24.7, firmaG: 21.2, scelta: 'togli', regola: 'sede', risposte: true },
  { id: 'L-035', tipo: 'opportunita', cl: 'olmo', p: 'anna', g: 'sara', st: 'pronto', ore: 34.6, firmaP: 33.9, firmaG: 27.3, scelta: 'togli', regola: 'sede', risposte: true },
  { id: 'L-033', tipo: 'traccia', cl: 'olmo', p: 'sara', st: 'interno', ore: 43.8 }
];

/* ---------- da Pilota a Garante ----------
   Dieci ipotesi confermate, e il Pilota diventa supplente. La soglia è da tarare; il conto lo vedono solo lui e il suo Garante. */
const PERCORSO = { pilota: 'anna', garante: 'marco', fatte: 6, meta: 10 };

/* ---------- andamento, numeri inventati ----------
   I quattro indicatori sono quelli del metodo, su tre mesi già chiusi: una firma messa in fretta oggi non li fa salire.
   Gli obiettivi si fissano dopo la misura di partenza. */
const TRIMESTRE = {
  firmati: 22, senza: 2, conAI: 18, errori: 1, ritorni: 1,
  tempo: { risparmio: 190, controllo: 115, campione: 12 },   /* il controllo comprende firme, Officina e Referente AI */
  beneficio: { risposte: 19, voci: [['Utilità', 4.3], ['Carico sostenibile', 3.4], ['Apprendimento', 4.0]] }
};
/* Dove si usa il metodo, per area e per gruppo: 0 quasi nessuno, 1 pochi, 2 circa metà, 3 molti, 4 quasi tutti. Le prove partono una per volta. */
const GRUPPI = ['Junior', 'Senior', 'Sedi estere', 'Collegati'];
const LIVELLI = ['Quasi nessuno', 'Pochi', 'Circa metà', 'Molti', 'Quasi tutti'];
const USO = [
  ['Opportunità per i clienti', 'Prima prova', [3, 2, 2, 1]],
  ['Promozione e vendita', 'Seconda prova', [2, 2, 1, 1]],
  ['Relazioni', 'Terza prova, appena partita', [1, 1, 0, 0]]
];
/* Domande e dubbi raccolti in Officina: non si salva chi li ha scritti. Il Referente AI risponde entro l’incontro successivo. */
const DUBBI = [
  { id: 'd1', t: 'Per un mio cliente il paese giusto è proprio quello che una regola toglie. Che cosa faccio?' },
  { id: 'd2', t: 'Un cliente chiede se usiamo l’AI. Che cosa rispondo?', r: 'Sì. In fondo al documento c’è scritto che cosa ha fatto l’AI, che cosa abbiamo fatto noi e chi ne risponde.' }
];
/* Le decisioni della direzione. Questa cambia davvero le scadenze. */
const DECISIONI = [
  { id: 'tempo', t: 'Dare ai Garanti due giorni per firmare, invece di uno?', d: 'Il carico è la voce più bassa del sondaggio: 3,4 su 5.' }
];
