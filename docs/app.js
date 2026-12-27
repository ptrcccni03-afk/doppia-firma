/* Doppia Firma · prototipo didattico.
   Nessuna AI è collegata: le bozze sono già scritte in dati.js. Tutto resta nel browser di chi guarda. */
'use strict';

/* ==================== strumenti ==================== */
const $ = (s, r = document) => r.querySelector(s);
const h = s => String(s ?? '').replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const quanti = (n, uno, tanti) => `${n} ${n === 1 ? uno : tanti}`;
const ad = nome => (/^A/.test(nome) ? 'ad ' : 'a ') + nome;
const maiuscola = t => t.charAt(0).toUpperCase() + t.slice(1), minuscola = t => t.charAt(0).toLowerCase() + t.slice(1);
const elenca = v => v.length < 2 ? v.join('') : `${v.slice(0, -1).join(', ')} ${/^e/i.test(v[v.length - 1]) ? 'ed' : 'e'} ${v[v.length - 1]}`;

const ORA = 36e5, GIORNO = 24 * ORA;
const MESI = ['gennaio', 'febbraio', 'marzo', 'aprile', 'maggio', 'giugno', 'luglio', 'agosto', 'settembre', 'ottobre', 'novembre', 'dicembre'];
const SETTIMANA = ['domenica', 'lunedì', 'martedì', 'mercoledì', 'giovedì', 'venerdì', 'sabato'];
const mese = n => MESI[(new Date().getMonth() + n + 12) % 12];
const data = t => { const d = new Date(t); return `${d.getDate() === 1 ? '1º' : d.getDate()} ${MESI[d.getMonth()]}`; };
const ilGiorno = t => (/^(8|11) /.test(data(t)) ? 'l’' : 'il ') + data(t);
const mezzanotte = t => new Date(t).setHours(0, 0, 0, 0);
function quando(t, conOra = true) {
  const g = Math.round((mezzanotte(t) - mezzanotte(Date.now())) / GIORNO), vicino = Math.abs(g) < 7;
  const nome = { '-1': 'ieri', 0: 'oggi', 1: 'domani' }[g] || (vicino ? SETTIMANA[new Date(t).getDay()] : data(t));
  return conOra && vicino ? `${nome} alle ${new Date(t).toTimeString().slice(0, 5)}` : nome;
}
const FESTE = ['1-1', '6-1', '25-4', '1-5', '2-6', '15-8', '1-11', '8-12', '25-12', '26-12'];
const feriale = t => { const d = new Date(t); return d.getDay() % 6 > 0 && !FESTE.includes(`${d.getDate()}-${d.getMonth() + 1}`); };
/* n giorni lavorativi dopo t. Con n = 0 resta lo stesso giorno, se è lavorativo. */
function lavorativo(t, n, verso = 1) { const d = new Date(t); while (n > 0 || !feriale(d)) { d.setDate(d.getDate() + verso); if (feriale(d)) n--; } return +d; }
/* n ore d’ufficio prima di t, dalle 9 alle 18: così i lavori della demo non nascono di domenica o di notte. */
function ufficio(t, ore) {
  for (let d = new Date(t), m = ore * ORA; ;) {
    const apre = new Date(d).setHours(9, 0, 0, 0), fine = Math.min(d, new Date(d).setHours(18, 0, 0, 0)), qui = feriale(d) ? Math.max(0, fine - apre) : 0;
    if (qui && m <= qui) return fine - m;
    m -= qui; d.setDate(d.getDate() - 1); d.setHours(18, 0, 0, 0);
  }
}
const traGiorni = n => lavorativo(Date.now() + n * GIORNO, 0);
function officinaIl() { const d = new Date(); do d.setDate(d.getDate() + ((4 - d.getDay() + 7) % 7 || 7)); while (!feriale(d)); return d.setHours(11, 0, 0, 0); }

const icona = (() => {
  const T = {
    oggi: 'M4 11l8-7 8 7v9H4zM10 20v-6h4v6', lavori: 'M6 3h8l4 4v14H6zM9 12h6M9 16h6', clienti: 'M4 8h16v12H4zM9 8V5h6v3',
    regole: 'M5 4h14v12h-7l-4 4v-4H5zM9 9h6', andamento: 'M5 20v-8M12 20V5M19 20v-5', cerca: 'M11 5a6 6 0 1 0 0 12a6 6 0 0 0 0-12M15.5 15.5L20 20',
    matita: 'M5 19l1-4L16 5l3 3L9 18z', stampa: 'M7 9V4h10v5M7 17H4V9h16v8h-3M7 14h10v6H7z', copia: 'M9 9h11v11H9zM15 9V4H4v11h5',
    indietro: 'M15 5l-7 7 7 7', avanti: 'M9 5l7 7-7 7', chiudi: 'M6 6l12 12M18 6L6 18', giu: 'M6 9l6 6 6-6'
  };
  return (n, dim = 20) => `<svg class="ico" width="${dim}" height="${dim}" viewBox="0 0 24 24" aria-hidden="true"><path d="${T[n]}"/></svg>`;
})();

/* ==================== firme e sigillo ====================
   La firma è un tratto solo che prosegue fino al sigillo: due penne, un segno. */
const LETTERE = {
  a: 'c8 -4 16 -33 35 -36c-20 -8 -32 14 -28 28c5 15 24 3 30 -27c-3 13 -6 27 1 32c4 3 8 0 12 -4',
  n: 'c5 -8 8 -26 13 -33c5 6 -2 22 -4 35c5 -18 14 -36 23 -36c9 1 0 25 3 33c2 5 9 3 14 -3',
  r: 'c7 -9 11 -25 14 -40c1 8 8 9 15 7c-5 12 -9 29 -4 33c4 3 9 0 14 -4',
  c: 'c8 -7 14 -30 29 -33c-12 -5 -24 8 -22 22c2 16 19 13 31 7',
  o: 'c8 -5 10 -32 23 -34c-15 -2 -22 33 -6 35c15 1 20 -34 6 -35c2 9 14 11 26 5',
  l: 'c14 -12 30 -58 24 -80c-8 -8 -18 40 -15 64c2 18 14 16 25 12',
  e: 'c13 -4 26 -17 23 -28c-5 -9 -20 2 -18 17c2 15 18 13 31 7',
  A: 'c20 -14 46 -66 58 -96c1 26 -6 70 4 94c-10 -22 -34 -36 -52 -30c18 -9 50 -2 68 28',
  M: 'c10 -26 18 -64 25 -94c4 26 2 54 5 78c10 -28 24 -56 36 -82c3 28 -5 62 3 90c4 9 14 6 24 1',
  S: 'm52 -80c0 -21 -34 -19 -36 2c-2 21 36 23 32 50c-4 28 -48 32 -50 9c4 -13 40 6 76 13',
  E: 'm48 -80c-10 -21 -40 -7 -32 14c4 10 15 12 26 10c-24 -2 -43 14 -36 35c6 26 38 26 60 12'
};
/* Ognuno ha la sua mano: larghezza, altezza, inclinazione, salita della riga. */
const MANO = { anna: [.86, .92, -8, -3], marco: [.72, 1.02, -20, -7], sara: [.8, .96, -14, -4], elena: [.95, .88, -4, -2] };
function scrivi(chi, scala) {
  const [sx, sy, incl, sale] = MANO[chi], a = sale * Math.PI / 180, t = Math.tan(incl * Math.PI / 180);
  const gira = (x, y) => {
    const u = (x * sx + y * t * sy) * scala, v = y * sy * scala;
    return [u * Math.cos(a) - v * Math.sin(a), u * Math.sin(a) + v * Math.cos(a)];
  };
  let x = 0, y = 0;
  const d = [...PERSONE[chi].n].map(c => LETTERE[c].replace(/([mc])([^mc]+)/g, (_, comando, numeri) => {
    const n = numeri.trim().split(' ').map(Number), p = [];
    for (let i = 0; i < n.length; i += 2) p.push(gira(n[i], n[i + 1]));
    x += p[p.length - 1][0]; y += p[p.length - 1][1];
    return comando + p.map(q => q.map(v => v.toFixed(1)).join(' ')).join(' ');
  })).join('');
  return { d, x, y };
}
/* Il sigillo sono due onde in controfase: dove una lascia spazio entra l’altra. Il numero del lavoro cambia i petali. */
function trama(cx, cy, R, id, parte, fili, passi) {
  const n = +String(id).replace(/\D/g, '') || 42, petali = 5 + n % 5, apertura = 2.7 + (n * 3 % 5) * .28, ricciolo = n % 2 ? .02 : -.022;
  const [base, fase] = parte === 'p' ? [.75, 0] : [.62, Math.PI];
  return Array.from({ length: fili }, (_, i) => {
    const f = fase + (i / (fili - 1) - .5) * apertura; let d = '';
    for (let j = 0; j < passi; j++) {
      const t = j / passi * 2 * Math.PI - Math.PI / 2, r = R * (base + .235 * Math.cos(petali * t + f) + ricciolo * Math.cos(2 * petali * t - f));
      d += (j ? 'L' : 'M') + (cx + r * Math.cos(t)).toFixed(1) + ' ' + (cy + r * Math.sin(t)).toFixed(1);
    }
    return `<path pathLength="1" style="--i:${i}" d="${d}Z"/>`;
  }).join('');
}
const inchiostro = (parte, si, html) => `<g class="inch ${parte}${si ? '' : ' manca'}">${html}</g>`;
/* Sigillo piccolo: dice a colpo d’occhio quante firme ci sono. */
function sigillo(id, p, g, dim = 44) {
  const fili = dim < 60 ? 4 : 9, passi = dim < 60 ? 90 : 200, stato = p && g ? 'due firme' : p || g ? 'una firma' : 'nessuna firma';
  return `<svg class="sig" width="${dim}" height="${dim}" viewBox="0 0 100 100" stroke-width="${dim < 60 ? 1.7 : .9}" role="img" aria-label="Sigillo: ${stato}">` +
    inchiostro('p', p, trama(50, 50, 49, id, 'p', fili, passi)) + inchiostro('g', g, trama(50, 50, 49, id, 'g', fili, passi)) + '</svg>';
}
/* La riga delle firme: a sinistra il Pilota, a destra il Garante, in mezzo il sigillo che nasce dai due tratti. */
function rigaSvg(id, { W, H, R, cx = W / 2, cy = H / 2, bordo = 20, scala = .7, base = cy + 18, p, g, anima = '' }) {
  let tratti = ['', ''];
  if (p) {
    const s = scrivi(p, scala), x = bordo + s.x, y = base + s.y, luce = cx - R - x;
    tratti[0] = `<path class="penna" pathLength="1" d="M${bordo} ${base}${s.d}C${x + luce * .3} ${y - 12} ${x + luce * .55} ${cy + 26} ${cx - R * .96} ${cy}"/>`;
  }
  if (g) {
    const s = scrivi(g, scala), x0 = W - bordo - 24 * scala - s.x, x = x0 + s.x, y = base + s.y, q = 30 * scala, luce = x0 - cx - R;
    tratti[1] = `<path class="penna" pathLength="1" d="M${x0} ${base}${s.d}c${q} ${-q * .3} ${q * 1.1} ${q * 1.1} ${-q * .7} ${q * 1.3}C${x - s.x * .7} ${base + q * 1.5} ${cx + R + luce * .5} ${cy + 34} ${cx + R * .96} ${cy}"/>`;
  }
  const fili = R > 70 ? 12 : 9;
  return `<svg class="segni ${anima}" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" aria-hidden="true"><circle class="fondo" cx="${cx}" cy="${cy}" r="${R + 6}"/><g class="timbro" style="transform-origin:${cx}px ${cy}px">` +
    inchiostro('p', p, tratti[0] + `<g class="trama">${trama(cx, cy, R, id, 'p', fili, 240)}</g>`) +
    inchiostro('g', g, tratti[1] + `<g class="trama">${trama(cx, cy, R, id, 'g', fili, 240)}</g>`) + '</g></svg>';
}

/* ==================== stato ==================== */
const CHIAVE = 'doppia-firma', FORMA = 3;
const VIGENTI = REGOLE.filter(r => r.stato !== 'attesa').map(r => r.k);
function daSeme(x, ora) {
  const fa = n => ufficio(ora, n), T = TIPI[x.tipo];
  const l = {
    id: x.id, tipo: x.tipo, cl: x.cl, p: x.p, g: x.g, st: x.st, nato: fa(x.ore), consegna: lavorativo(fa(x.ore), T.giorni + 1), chiesto: `${T.n} per ${CLIENTI[x.cl].n}`,
    tolti: {}, idea: null, mod: {}, scelta: x.scelta || null, regola: x.regola || null, vigenti: VIGENTI, storia: [], rimando: x.rimando && { da: x.rimando.da, t: x.rimando.t }
  };
  const segna = (n, chi, t) => l.storia.push({ q: fa(n), chi, t });
  segna(x.ore, x.p, 'chiede la bozza');
  if (x.regola) segna(x.ore, null, `Una regola di ${PERSONE[REGOLE.find(r => r.k === x.regola).da].n} corregge la bozza`);
  if (x.firmaP) { l.firmaP = fa(x.firmaP); l.scade = lavorativo(l.firmaP, 1); segna(x.firmaP, x.p, 'rilegge e firma'); }
  if (x.passato) { segna(x.passato.ore, null, `Tempo scaduto: da ${PERSONE[x.passato.da].n} passa a ${PERSONE[x.g].n}`); l.scade = lavorativo(fa(x.passato.ore), 1); }
  if (x.rimando) { segna(x.rimando.ore, x.rimando.da, `rimanda: «${x.rimando.t}»`); l.firmaP = null; }
  if (x.firmaG) { l.firmaG = fa(x.firmaG); segna(x.firmaG, x.g, `${x.regola ? 'conferma la regola' : documento(l).dubbio[x.scelta === 'togli' ? 'fatto' : 'tenuto']} e firma`); }
  return l;
}
function nuovo() {
  const ora = Date.now();
  return { forma: FORMA, salvato: ora, io: 'anna', n: 42, visto: false, lavori: LAVORI.map(x => daSeme(x, ora)), regole: structuredClone(REGOLE), assenti: {}, decise: {}, giro: { passo: 0, lavoro: null } };
}
function carica() {
  try {
    const x = JSON.parse(localStorage.getItem(CHIAVE));
    if (x?.forma !== FORMA) return nuovo();
    /* A pagina chiusa il tempo della demo si ferma, così le scadenze non passano da sole. */
    const pausa = Date.now() - x.salvato;
    if (pausa > ORA) for (const l of x.lavori) {
      for (const k of ['nato', 'consegna', 'firmaP', 'firmaG', 'scade']) if (l[k]) l[k] += pausa;
      l.consegna = lavorativo(l.consegna, 0); l.storia.forEach(e => { e.q += pausa; });
    }
    return x;
  } catch { return nuovo(); }
}
function salva() { S.salvato = Date.now(); try { localStorage.setItem(CHIAVE, JSON.stringify(S)); } catch { /* navigazione privata: si lavora in memoria */ } }

/* ==================== il metodo ==================== */
const nome = k => PERSONE[k].n;
const lavoro = id => S.lavori.find(l => l.id === id);
const titolo = l => `${TIPI[l.tipo].n} per ${CLIENTI[l.cl].n}`;
const segna = (l, chi, t) => l.storia.push({ q: Date.now(), chi, t });
const toccaA = l => l.st === 'bozza' ? l.p : l.st === 'garante' ? l.g : null;
const daFare = chi => S.lavori.filter(l => toccaA(l) === chi);
const puoChiedere = () => S.io !== 'luca';

/* Regole comuni: valgono solo dopo l’Officina, e solo nel loro ambito. */
const regola = k => S.regole.find(r => r.k === k);
const inUso = r => r.stato === 'vale' || r.stato === 'rivedere';
/* La confermano gli altri Garanti: chi l’ha scritta da solo non basta, e nemmeno il Referente AI. */
const GARANTI = Object.keys(PERSONE).filter(k => Object.keys(PERSONE[k].lavori).length);
const devono = r => GARANTI.filter(k => k !== r.da && !S.assenti[k]);
const mancano = r => devono(r).filter(k => !r.si?.includes(k));
const inAmbito = (r, cl) => r.amb.cliente ? r.amb.cliente === cl : r.amb.settore ? r.amb.settore === CLIENTI[cl].settore : true;
const ambito = r => r.amb.nome || (r.amb.cliente ? `solo ${CLIENTI[r.amb.cliente].n}` : r.amb.settore ? SETTORI[r.amb.settore] : TIPI[r.tipo].tutti);
function regolePer(dubbio, cl) {
  const r = [dubbio?.k, dubbio?.simile].map(regola).filter(x => x && inUso(x));
  return { applica: r.find(x => inAmbito(x, cl)), proponi: r.find(x => !inAmbito(x, cl)) };
}

/* Il Garante è chi conosce meglio il settore del cliente e il tipo di lavoro, mai chi ha scritto la bozza. Il secondo della lista è il supplente. */
const giorniFirma = () => S.decise.tempo === 'Sì' ? 2 : 1;
function garanti(tipo, cl, pilota) {
  const voto = k => (PERSONE[k].lavori[tipo] || 0) + (PERSONE[k].settori.includes(CLIENTI[cl].settore) ? 2 : 0);
  const tutti = Object.keys(PERSONE).filter(k => k !== pilota && PERSONE[k].lavori[tipo])
    .sort((a, b) => voto(b) - voto(a) || (b === 'elena') - (a === 'elena'));
  const presenti = tutti.filter(k => !S.assenti[k]);
  return presenti.length ? presenti : tutti;
}
const supplente = l => garanti(l.tipo, l.cl, l.p).find(k => k !== l.g && !l.saltati?.includes(k));
function perche(k, tipo, cl) {
  const settore = CLIENTI[cl].settore;
  if (PERSONE[k].settori.includes(settore)) return `conosce ${settore === 'macchine' ? '' : 'il settore '}${SETTORI[settore]}`;
  return PERSONE[k].lavori[tipo] > 1 ? 'conosce questo tipo di lavoro' : k === 'elena' ? 'firma quando manca un altro esperto' : 'ha già seguito lavori così';
}

/* ---------- la richiesta: che cosa si toglie, che cosa si prepara, quante firme ---------- */
const PLURALI = { targa: 'targhe', 'data di nascita': 'date di nascita', importo: 'importi', nome: 'nomi', contatto: 'contatti', numero: 'numeri', indirizzo: 'indirizzi', IBAN: 'IBAN', 'codice fiscale': 'codici fiscali' };
const dettoTolti = v => elenca(Object.entries(v || {}).map(([k, n]) => `${n} ${n === 1 ? k : PLURALI[k]}`));
const NOTI = new Set(('italia europa asia africa america germania francia spagna portogallo austria svizzera svezia norvegia finlandia danimarca olanda belgio irlanda inghilterra polonia ungheria romania bulgaria grecia serbia croazia slovenia slovacchia albania turchia marocco tunisia algeria egitto emirati dubai arabia israele india cina giappone corea vietnam thailandia indonesia australia canada messico brasile argentina cile perù colombia usa stati uniti regno unito repubblica ceca nord sud est ovest ' +
  'hannover colonia francoforte barcellona lisbona praga budapest bucarest zurigo casablanca shanghai lombardia piemonte veneto emilia romagna toscana lazio campania puglia sicilia sardegna liguria marche umbria abruzzo calabria trentino milano roma torino bologna firenze napoli venezia verona genova parigi londra berlino madrid vienna varsavia atene ' +
  'ai officina garante pilota referente direzione cliente excel word powerpoint natale pasqua oggi domani subito prima dopo ' +
  'di per con e ed a ad da in su tra fra o il lo la i gli le un uno una del dello della dei degli delle al allo alla ai alle nel nella sul sulla che chi è ha era sono ' +
  'lista mercati paesi proposta relazione scheda opportunità traccia incontro fiera bando ' +
  [...Object.keys(CLIENTI), ...Object.keys(PERSONE)].join(' ')).split(' '));
const CIFRA = '(?:\\w*mila|milion[ei]|miliard[oi]|mln|mld|k)', MONETA = '(?:€|euro\\b|eur\\b|dollari\\b|\\$|sterline\\b)';
const DATI = [
  ['contatto', /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g],
  ['contatto', /\b[\w-]+(?:\s(?:punto|trattino)\s[\w-]+)*\schiocciola\s[\w-]+(?:(?:\spunto\s|\.)[\w-]+)*/gi],
  ['IBAN', /\b(?=[a-z]{2}\d{2}(?:\s?[a-z0-9]){11})[a-z]{2}\d{2}(?:\s?[a-z])?(?:\s?\d[a-z0-9]*){1,8}\b/gi],
  ['codice fiscale', /\b[A-Z]{6}\d{2}[A-Z]\d{2}[A-Z]\d{3}[A-Z]\b/gi],
  ['data di nascita', /\b(?:nat[oa] (?:il|l’|l')|data di nascita\D{0,20}?)\s?\d{1,2}[\s/.-]\w+[\s/.-]\d{2,4}\b/gi],
  ['targa', /\b[A-Z]{2}\s?\d{3}\s?[A-Z]{2}\b/g],
  ['indirizzo', /\b(?:[Vv]ia|[Vv]iale|[Pp]iazza|[Cc]orso|[Ll]argo)\s[A-ZÀ-Ý][\wà-ÿ'’]*(?:\s[A-ZÀ-Ý][\wà-ÿ'’]*)*,?\s?\d+\b/g],
  ['importo', new RegExp(`(?:€|\\$)\\s?\\d[\\d.,]*(?:\\s?${CIFRA}\\b)?(?:\\s(?:di\\s)?euro\\b)?`, 'gi')],
  ['importo', new RegExp(`\\b\\d[\\d.,]*\\s?(?:${CIFRA}\\s?(?:di\\s)?)?${MONETA}`, 'gi')],
  ['importo', new RegExp(`\\b(?:\\d[\\d.,]*|un|uno|due|tre|quattro|cinque|sei|sette|otto|nove|dieci|venti|trenta|cinquanta|cento|mezzo|qualche|alcuni)\\s?(?:mila|milion[ei]|miliard[oi]|mln|mld)\\b(?:\\s(?:di\\s)?${MONETA})?`, 'gi')],
  ['importo', new RegExp(`\\b\\w*mila\\s(?:di\\s)?${MONETA}`, 'gi')],
  ['importo', /\b\d[\d.,]*\s?k\b|\bscont[oi]\s(?:del\s)?\d+\s?%/gi],
  ['numero', /\+?\d[\d\s./-]{6,}\d/g],
  ['numero', /\b(?!(?:19|20)\d\d\b)\d{4,}\b/g]
];
/* Dopo un titolo o un verbo come «chiama» c’è quasi sempre una persona, anche se è scritta in minuscolo. */
const PERSONA = /\b((?:sig(?:\.?ra|nora?|\.)|dott(?:\.?ssa|\.)|ing\.|avv\.|geom\.|rag\.|prof\.|(?:si )?chiama|di nome|(?:e-?mail|mail|scrivi|telefona) a)\s)([a-zà-ÿ'’]+)(\s[a-zà-ÿ'’]+)?/gi;
/* I nomi più comuni si tolgono sempre, anche in minuscolo o tutti maiuscoli, con la parola che segue: di solito è il cognome. */
const COMUNI = new RegExp('(^|[^\\wà-ÿ])(' + ('mario giovanni giuseppe antonio francesco alessandro andrea matteo lorenzo davide simone federico riccardo stefano roberto paolo giorgio alberto claudio enrico fabio filippo giacomo giulio luigi michele nicola salvatore tommaso vincenzo carlo daniele ' +
  'giulia francesca martina valentina alessia silvia laura paola federica elisa ilaria roberta cristina monica maria teresa lucia caterina beatrice camilla').replace(/ /g, '|') + ')(?![\\wà-ÿ])(\\s[a-zà-ÿ\'’]+)?', 'gi');
const DATA = /^(\d{1,2}[/.-]\d{1,2}[/.-]\d{2,4}|\d{4}\s?[-/]\s?\d{4})$/;
function togliDati(testo) {
  const tolti = {}, conta = k => { tolti[k] = (tolti[k] || 0) + 1; return `[${k}]`; };
  for (const [k, re] of DATI) testo = testo.replace(re, m => DATA.test(m.trim()) ? m : conta(k));
  /* Nomi di persona: nel dubbio si tolgono. Una parola maiuscola in mezzo alla frase, se non è un paese, un cliente o un collega, è un nome. */
  testo = testo.replace(/(^|[.!?:]\s+|[\s(«"'’])((?:[A-ZÀ-Ý]['’])?[A-ZÀ-Ý][a-zà-ÿ]+(?:\s+(?:[A-ZÀ-Ý]['’])?[A-ZÀ-Ý][a-zà-ÿ]+)*)/g, (tutto, prima, parole) => {
    const p = parole.split(/\s+/), capo = !prima.trim() && prima === '' || /[.!?:]/.test(prima), ignota = w => !NOTI.has(w.toLowerCase());
    const uscita = []; let aperto = false;
    p.forEach((w, i) => {
      /* «Giovanni De Luca»: dopo un nome ignoto, anche un cognome uguale al nome di un collega è un cognome. */
      const nomeProprio = (ignota(w) || (aperto && PERSONE[w.toLowerCase()])) && !(capo && i === 0 && !(p.length > 1 && ignota(p[1]) && !/(re|ci|mi|la|ra)$/.test(w)));
      if (nomeProprio) { if (!aperto) uscita.push(conta('nome')); aperto = true; } else { uscita.push(w); aperto = false; }
    });
    return prima + uscita.join(' ');
  });
  testo = testo.replace(COMUNI, (tutto, prima, uno, due = '') => prima + conta('nome') + (NOTI.has(due.trim().toLowerCase()) ? due : ''));
  testo = testo.replace(PERSONA, (tutto, prima, uno, due = '') => NOTI.has(uno.toLowerCase()) ? tutto : prima + conta('nome') + (NOTI.has(due.trim().toLowerCase()) ? due : ''));
  return { pulito: testo, tolti };
}
const RISERVATO = new RegExp('\\b(' + [
  'riservat\\w*|confidenzial\\w*|segret\\w*|password|passwd|pwd|psw|pin(?=\\s?(?:[:=\\d]|è))|token|api[ -]?key|credenzial\\w*|pass(?=\\s?[:=/]|\\s\\w+\\s?[:=/])',
  'contrat+[oi]|contrattual\\w*|clausol[ae]|nda',
  'bust[ae] paga|stipend\\w*(?! medi)\\b|retribuzion\\w*|ral|quanto (?:paghiamo|pagano|guadagna|prende)',
  'cartell[ae] clinic\\w*|certificat[oi] medic\\w*|dati sanitari|malat\\w*|diagnos\\w*|tumor[ei]|cancro|infart\\w*|ricover\\w*|in ospedale|gravidanza|incinta|maternità|covid|depression\\w*|invalidità|disabil\\w*|infortun\\w*',
  'curricul\\w*|cv'].join('|') + ')(?![\\wà-ÿ])|(?:^|\\s)accord[oi]\\b', 'i');
const DECISIONE = new RegExp('\\b(' + [
  'decid(?:i|ere|iamo|a)|approv(?:a|are|iamo)|assum\\w*|assunzion\\w*|licenzi\\w*|promuov\\w*|bocci\\w*|scegliamo|scegli(?:ere)? (?:chi|tu)|candidat\\w*|colloqui\\w*',
  '(?:chi|person[ae]|dipendent[ei]|opera[io]|collegh?[aei]|personale)\\s(?:\\w+\\s){0,3}?(?:taglia\\w*|a casa)|taglia\\w*\\s(?:\\w+\\s){0,2}?(?:person\\w*|dipendent\\w*|opera[io]|collegh\\w*|post[oi] di lavoro)|mandare a casa',
  'moll(?:are|iamo)|teniamo o|chiudiamo (?:il |i )?(?:rapport\\w*|con)|facciamo (?:lo |uno )?sconto|pagell[ae]',
  'valut(?:a|are|iamo) (?:il |la |i |le |lo )?(?:collegh?\\w*|dipendent\\w*|person\\w*|prestazion\\w*)'].join('|') + ')\\b|pi[uù] brav[oaie]\\b', 'i');
const GIUDIZIO = /\b[Vv]alutazion[ei] d(?:i|el|ella) [A-ZÀ-Ý]/;
/* Segni che il testo uscirà dall’azienda. */
const ESCE = /\b(?:(?:al|per il) cliente|da (?:mandar|inviar|spedir|consegnar|mostrar|girar|dar)(?:e|gli|glielo)|gliel[aoei]|(?:mostr|mand|invi|consegn|gir|sped)\w* (?:a )?(?:loro|a (?:faro|vela|olmo|quarzo))|via mail)\b/i;
const QUANDO = ['oggi', 'domani', 'dopodomani'];
/* «entro venerdì», «per domani»: se hai detto quando, la consegna è quella. */
function detta(testo) {
  const m = testo.toLowerCase().match(/\b(oggi|stasera|domani|dopodomani|luned|marted|mercoled|gioved|venerd)/); if (!m) return null;
  const g = SETTIMANA.findIndex(x => x.startsWith(m[1])), n = g > 0 ? (g - new Date().getDay() + 7) % 7 || 7 : Math.max(0, QUANDO.indexOf(m[1]));
  return lavorativo(Date.now() + n * GIORNO, 0);
}
const posto = (testo, v) => v.map(([k, re]) => [k, testo.search(re)]).filter(x => x[1] >= 0).sort((a, b) => a[1] - b[1])[0];
function leggi(testo) {
  testo = testo.trim();
  const { pulito, tolti } = togliDati(testo);
  const rosso = RISERVATO.test(testo) ? 'dati' : DECISIONE.test(testo.replace(/\bper decidere\b/gi, '')) || GIUDIZIO.test(testo) ? 'decisione' : null;
  const clienti = Object.keys(CLIENTI).filter(k => new RegExp(`\\b${k}\\b`, 'i').test(testo));
  /* Se le parole indicano più lavori, vale quella scritta per prima: «mail con la proposta» è una mail. */
  const primo = posto(testo, Object.keys(TIPI).map(k => [k, TIPI[k].re])), altro = posto(testo, FUORI.map((x, i) => [i, x.re]));
  let fuori = altro && (!primo || altro[1] < primo[1]) ? FUORI[altro[0]].t : null;
  if (!fuori && primo && TIPI[primo[0]].interno && ESCE.test(testo)) fuori = 'Una traccia è per noi e resta in azienda. Se deve arrivare al cliente, serve un documento con due firme.';
  const tipo = fuori ? null : primo?.[0] || null;
  /* Se c’è di mezzo un cliente, «interno» non basta a saltare le firme: nel dubbio ne servono due. */
  const forzato = !!tipo && !TIPI[tipo].interno && /\b(per me|per noi|intern[oa]|solo nostr\w)\b/i.test(testo);
  return { testo, pulito, tolti, rosso, tipo, fuori, clienti, cl: clienti.length === 1 ? clienti[0] : null, forzato, entro: detta(testo) };
}

/* ---------- il giro: chiedi, firma, scegli e firma ---------- */
function crea({ tipo, cl, chiesto, tolti = {}, idea, entro }) {
  const T = TIPI[tipo], ora = Date.now(), doc = documento({ tipo, cl, nato: ora });
  const l = {
    id: 'L-' + String(S.n++).padStart(3, '0'), tipo, cl, p: S.io, st: T.interno ? 'interno' : 'bozza', nato: ora, consegna: entro || lavorativo(ora, T.giorni),
    chiesto: chiesto || `${T.n} per ${CLIENTI[cl].n}`, tolti, idea: idea ?? null, mod: {}, scelta: null, regola: null, vigenti: S.regole.filter(inUso).map(r => r.k), storia: [], nuovo: true
  };
  if (!T.interno) l.g = garanti(tipo, cl, S.io)[0];
  segna(l, S.io, 'chiede la bozza');
  const r = regolePer(doc.dubbio, cl).applica;
  if (r) { l.regola = r.k; r.usi++; segna(l, null, `Una regola di ${nome(r.da)} corregge la bozza`); }
  for (const b of doc.blocchi) for (const x of [b, ...(b.li || [])]) if (x.regola && regola(x.regola) && inUso(regola(x.regola))) regola(x.regola).usi++;
  S.lavori.unshift(l); S.visto = true;
  if (S.giro.passo === 0 && !S.giro.chiuso && !T.interno) S.giro = { passo: 1, lavoro: l.id };
  if (S.giro.passo === 6 && l.regola) S.giro.passo = 7;
  return l;
}
function firmaPilota(l) {
  if (l.st !== 'bozza' || l.p !== S.io) return false;
  l.st = 'garante'; l.firmaP = Date.now(); l.scade = lavorativo(l.firmaP, giorniFirma()); l.rimando = null;
  segna(l, S.io, 'rilegge e firma');
  if (S.giro.passo === 1 && S.giro.lavoro === l.id) S.giro.passo = 2;
  return true;
}
/* La firma è la risposta: senza una scelta non c’è nessun modo di firmare.
   «togli» accetta la correzione proposta, «tieni» lascia il testo della bozza. */
function firmaGarante(l, scelta) {
  if (l.st !== 'garante' || l.g !== S.io || l.g === l.p || !['togli', 'tieni'].includes(scelta)) return false;
  const doc = documento(l), d = doc.dubbio, accetta = scelta === 'togli', gia = giaToccato(l, doc), r = l.regola && regola(l.regola);
  segna(l, S.io, `${gia ? (accetta ? 'conferma il punto già corretto' : 'rimette il testo della bozza') : r ? (accetta ? 'conferma la regola' : 'scrive che qui la regola non vale') : d[accetta ? 'fatto' : 'tenuto']} e firma`);
  if (gia && !accetta) delete l.mod[chiaveDubbio(doc)];
  l.scelta = gia && r ? 'togli' : scelta; l.st = 'pronto'; l.firmaG = Date.now(); l.proposte = 0;
  const proponi = x => { S.regole.unshift({ tipo: l.tipo, amb: { settore: CLIENTI[l.cl].settore }, perche: '', ...x, da: S.io, nata: l.id, stato: 'attesa', usi: 0, rev: 3 }); l.proposte++; };
  /* Una correzione già coperta da una regola non si conta due volte. */
  if (accetta && !gia && !r && !regola(d.k)) proponi({ k: d.k, ...structuredClone(LEZIONI[d.k]) });
  for (const [k, m] of Object.entries(l.mod)) if (m.da === S.io && m.perche) proponi({ k: `${l.id}/${k}`, t: m.perche });
  /* Una regola che qui non vale torna in Officina: si discute la regola, non solo il documento. */
  if (r && !gia && !accetta) { r.stato = 'rivedere'; r.contro = [...(r.contro || []), { da: S.io, l: l.id }]; l.contro = true; }
  if (S.giro.passo > 0 && S.giro.passo < 4 && S.giro.lavoro === l.id) S.giro.passo = 4;
  return true;
}
function passaSupplente(l, tardi) {
  const s = supplente(l); if (!s) return false;
  if (tardi) segna(l, null, `Tempo scaduto: da ${nome(l.g)} passa a ${nome(s)}`); else segna(l, l.g, `non può ora: passa a ${nome(s)}`);
  l.saltati = [...(l.saltati || []), l.g]; l.g = s; l.attesa = '';   /* ciò che si aspettava l’altro non vale per chi subentra */
  l.scade = lavorativo(Date.now(), giorniFirma());
  return true;
}
function rimanda(l, t) {
  segna(l, S.io, `rimanda: «${t}»`);
  l.st = 'bozza'; l.firmaP = null; l.saltati = []; l.rimando = { da: S.io, t };
}

/* ==================== il documento ====================
   Ogni blocco è fatto di pezzi: un paragrafo, una riga, un punto. Ogni pezzo si può correggere e ha una chiave, per esempio «2-3». */
function documento(l) {
  const src = DOCUMENTI[l.tipo][l.cl], fra = n => lavorativo(l.nato + n * GIORNO, 0, n < 0 ? -1 : 1);
  return typeof src === 'function' ? src({ d: n => data(fra(n)), il: n => ilGiorno(fra(n)), chiude: n => ilGiorno(traGiorni(n)), m: n => MESI[(new Date(l.nato).getMonth() + n + 12) % 12] }) : src;
}
/* Il punto su cui l’AI è meno sicura. Il Pilota può averlo già corretto prima di firmare, o il Garante può averlo riscritto con parole sue. */
const chiaveDubbio = doc => doc.dubbio && (doc.blocchi[doc.dubbio.b].tr ? `${doc.dubbio.b}-${doc.dubbio.r}` : String(doc.dubbio.b));
const giaToccato = (l, doc = documento(l)) => l.mod[chiaveDubbio(doc)];
function corretto(l) { const m = giaToccato(l); return m ? !!m.via : l.scelta ? l.scelta === 'togli' : !!l.regola; }
const presente = (l, x) => !x.regola || (l.vigenti || VIGENTI).includes(x.regola);
function pezzi(l, B, b) {
  const lista = B.tr || B.li || [B.p];
  return lista.map((x, i) => {
    if (x?.t && !presente(l, x)) return null;
    const k = B.p != null ? String(b) : `${b}-${i}`, celle = v => Array.isArray(v) ? v : [v];
    const z = { k, prima: celle(x?.prima ?? x?.t ?? x), ora: celle(x?.t ?? x), via: false, da: null, regola: x?.regola || B.regola || null };
    if (corretto(l) && (B.p != null ? B.poi : B.via === i)) {
      if (B.p != null) z.ora = [B.poi]; else z.via = true;
      z.da = giaToccato(l)?.da || (l.regola ? regola(l.regola)?.da : l.g); z.regola = l.regola;
    }
    const m = l.mod[k];
    if (m) Object.assign(z, { ora: m.testo || z.ora, via: !!m.via, da: m.da, regola: null, perche: m.perche, sua: true });
    return z;
  }).filter(Boolean);
}
/* Differenze parola per parola. I tratti uguali troppo brevi si uniscono alla modifica, così si legge bene. */
function differenza(prima, dopo) {
  const A = prima.split(/\s+/), B = dopo.split(/\s+/), L = Array.from({ length: A.length + 1 }, () => Array(B.length + 1).fill(0));
  for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const tratti = []; let i = 0, j = 0;
  const metti = (tipo, a, b) => { const u = tratti[tratti.length - 1]; if (u?.tipo === tipo) { u.a.push(...a); u.b.push(...b); } else tratti.push({ tipo, a, b }); };
  while (i < A.length || j < B.length) {
    if (i < A.length && j < B.length && A[i] === B[j]) metti('=', [A[i++]], [B[j++]]);
    else if (j >= B.length || (i < A.length && L[i + 1][j] >= L[i][j + 1])) metti('x', [A[i++]], []);
    else metti('x', [], [B[j++]]);
  }
  tratti.forEach((t, n) => { if (t.tipo === '=' && t.a.length < 3 && n && n < tratti.length - 1) t.tipo = 'x'; });
  const uniti = []; for (const t of tratti) { const u = uniti[uniti.length - 1]; if (u?.tipo === t.tipo) { u.a.push(...t.a); u.b.push(...t.b); } else uniti.push(t); }
  return uniti.map(t => t.tipo === '=' ? h(t.a.join(' ')) : (t.a.length ? `<del>${h(t.a.join(' '))}</del> ` : '') + (t.b.length ? `<ins>${h(t.b.join(' '))}</ins>` : '')).join(' ');
}
const mostra = (z, i, finale) => finale || z.ora[i] === z.prima[i] ? h(z.ora[i]) : differenza(z.prima[i], z.ora[i]);
const puoCorreggere = l => toccaA(l) === S.io || (l.st === 'interno' && l.p === S.io);

/* Un blocco del foglio. Con finale = true resta solo il testo che va al cliente. */
function blocco(l, doc, b, finale) {
  const B = doc.blocchi[b], d = doc.dubbio, tocca = !finale && puoCorreggere(l);
  if (!presente(l, B)) return '';
  if (B.h) return `<h2>${h(B.h)}</h2>`;
  const fonti = B.f ? `\u2060<sup class="rif">${B.f.join(', ')}</sup>` : '';
  const righe = pezzi(l, B, b).filter(z => !finale || !z.via), aperto = l.st === 'garante' || l.st === 'bozza';
  const attr = z => {
    const c = [];
    if (z.via) c.push('via'); else if (z.da && !finale && z.ora.some((x, i) => x !== z.prima[i])) c.push('nuovo');
    if (!finale && aperto && d && !corretto(l) && !z.sua && (z.k === `${d.b}-${d.r}` || z.k === String(d.b))) c.push('dubbio');
    if (!finale && aperto && !corretto(l) && !z.sua && (B.p != null ? B.poi : z.k === `${b}-${B.via}`)) c.push('cambia');
    if (!finale && z.da === l.p) c.push('da-p');
    if (tocca) c.push('tocca');
    return `${c.length ? ` class="${c.join(' ')}"` : ''}${tocca ? ` data-a="apri" data-k="${z.k}"` : ''}`;
  };
  const matita = z => tocca ? ` <button class="matita" aria-label="Correggi: ${h(z.ora[0].slice(0, 40))}">${icona('matita', 16)}</button>` : '';
  const sr = z => z.via && !finale ? '<span class="sr">Tolto: </span>' : '';
  if (B.tr) {
    const corpo = righe.map(z => apri?.k === z.k && tocca ? `<tr class="aperta"><td colspan="${B.th.length}">${modulo(l, z, B.th)}</td></tr>`
      : `<tr role="row"${attr(z)}>${z.ora.map((x, i) => i ? `<td role="cell" data-l="${h(B.th[i])}">${mostra(z, i, finale)}${i === z.ora.length - 1 ? matita(z) : ''}</td>` : `<th role="rowheader" scope="row">${sr(z)}${mostra(z, i, finale)}</th>`).join('')}</tr>`).join('');
    return `<table role="table"><thead role="rowgroup"><tr role="row">${B.th.map(x => `<th role="columnheader" scope="col">${h(x)}</th>`).join('')}</tr></thead><tbody role="rowgroup">${corpo}</tbody></table>${fonti ? `<p class="fonti-tab">${B.f.length > 1 ? 'Fonti' : 'Fonte'}${fonti}</p>` : ''}`;
  }
  const uno = (z, tag) => apri?.k === z.k && tocca ? `<${tag === 'li' ? 'li' : 'div'} class="aperta">${modulo(l, z)}</${tag === 'li' ? 'li' : 'div'}>` : `<${tag}${attr(z)}>${sr(z)}${mostra(z, 0, finale)}${tag === 'p' ? fonti : ''}${matita(z)}</${tag}>`;
  /* Chi deve scegliere legge prima come diventerebbe il testo: nessuno firma una frase che non ha visto. Se si toglie solo una riga, non serve. */
  const seCambia = !finale && !doc.blocchi[d?.b]?.tr && l.st === 'garante' && l.g === S.io && B.poi && !l.regola && !l.mod[String(b)]
    ? `<p class="diventa"><b>Se ${h(d.se)}, diventa:</b> ${differenza(B.p, B.poi)}</p>` : '';
  if (B.li) return `<${B.num ? 'ol' : 'ul'}>${righe.map(z => uno(z, 'li')).join('')}</${B.num ? 'ol' : 'ul'}>`;
  return righe.length ? uno(righe[0], 'p') + seCambia : '';
}
/* Il modulo per correggere si apre al posto del pezzo toccato. */
function modulo(l, z, testate) {
  const garante = S.io === l.g, campo = (x, i) => testate
    ? `<label>${h(testate[i])}<input name="c${i}" value="${h(x)}" required></label>`
    : `<label class="sr" for="c0">Testo</label><textarea id="c0" name="c0" rows="3" required>${h(x)}</textarea>`;
  return `<form class="corr ${garante ? 'g' : 'p'}" data-f="correggi" data-k="${z.k}"><div class="${testate ? 'celle' : ''}">${z.ora.map(campo).join('')}</div>` +
    (garante ? `<label>Perché? <small>Una frase. Può diventare una regola comune.</small><input name="perche" maxlength="140" value="${h(z.perche || '')}"></label>` : '') +
    `<div class="fila"><button class="btn ${garante ? 'g' : 'p'}">Tieni la modifica</button><button type="button" class="link" data-a="togliPezzo" data-k="${z.k}">Togli ${testate ? 'la riga' : 'questa frase'}</button><button type="button" class="link" data-a="chiudi">Annulla</button></div></form>`;
}
/* Il testo che esce davvero, senza segni di correzione: serve per copiarlo. */
function testoPiano(l) {
  const doc = documento(l), righe = [doc.titolo, doc.sotto, ''];
  doc.blocchi.forEach((B, b) => {
    if (!presente(l, B)) return;
    if (B.h) return righe.push('', B.h);
    pezzi(l, B, b).filter(z => !z.via).forEach((z, i) => righe.push(B.tr ? z.ora.map((x, j) => j ? `${B.th[j]}: ${x}` : x).join(' · ') : B.li ? `${B.num ? i + 1 + '.' : '-'} ${z.ora[0]}` : z.ora[0]));
  });
  return [...righe, '', 'Fonti', ...doc.fonti.map((f, i) => `${i + 1}. ${f}`)].join('\n');
}

/* La richiesta completa, da incollare nell’assistente AI: è così che le regole comuni arrivano nella bozza successiva. */
function richiesta(l) {
  const doc = documento(l), C = CLIENTI[l.cl], valide = S.regole.filter(r => inUso(r) && r.tipo === l.tipo && inAmbito(r, l.cl)), pensiero = l.idea ?? doc.idea;
  return [
    `Prepara ${TIPI[l.tipo].un} per un cliente in codice: ${C.n}, ${C.fa}.`, `La richiesta: «${l.chiesto}»`, ...(l.g && pensiero ? [`La mia idea, da mettere alla prova: «${pensiero}»`] : []),
    '', valide.length ? 'Regole comuni da rispettare:' : 'Nessuna regola comune per questo lavoro.', ...valide.map(r => `- ${r.t}${r.perche ? ` Perché: ${minuscola(r.perche)}` : ''} (${nome(r.da)}, ${ambito(r)})`),
    '', 'Usa solo queste fonti e metti il numero accanto a ogni affermazione:', ...doc.fonti.map((f, i) => `${i + 1}. ${f}`),
    '', 'Se un dato manca, scrivi che manca. Alla fine indica il punto più dubbio e gli altri da guardare.', 'Non usare nomi di persona, importi riservati o contratti.'
  ].join('\n');
}

/* ==================== schermate: il lavoro ==================== */
let S = carica();
let apri = null;      /* che cosa è aperto sul foglio: { k } un pezzo da correggere, { rimanda: true } */
let valida = null;    /* la regola appena confermata: resta in vista in Officina */
let appena = null;    /* la firma appena messa, per l’animazione: { id, chi: 'p' o 'g' } */
const larghezza = () => document.documentElement.clientWidth;
const calmo = () => matchMedia('(prefers-reduced-motion:reduce)').matches;
const guardaCome = (k, testo) => `<button class="btn demo" data-a="chi" data-v="${k}">${testo || `Guarda come ${nome(k)}`}</button>`;

/* I dettagli non stanno mai in mezzo: una «i» che si legge passandoci sopra o toccandola, oppure una voce che si apre. */
const info = (html, che = 'Spiegazione') => `<span class="info"><button type="button" data-a="info" aria-label="${che}">i</button><span class="nuvola" role="note">${html}</span></span>`;
const piega = (t, html, aperta) => `<details class="piega"${aperta ? ' open' : ''}><summary>${t}${icona('giu', 16)}</summary><div>${html}</div></details>`;
function glossa(r, coda = '') {
  return `<div class="glossa"><q>${h(r.t)}</q><p><b>${nome(r.da)}</b>, regola per ${h(ambito(r))}${r.perche ? info(h(r.perche), 'Perché questa regola') : ''}</p>${coda}</div>`;
}
/* Il margine destro: tutto ciò che riguarda il giudizio, accanto alla riga a cui si riferisce. */
function noteDi(l, doc, b) {
  const B = doc.blocchi[b], d = doc.dubbio, aperto = l.st === 'bozza' || l.st === 'garante', n = [];
  if (d?.b === b) {
    const r = l.regola && regola(l.regola), gia = giaToccato(l, doc), dubbio = coda => `<div class="nota dubbio"><b>Punto dubbio</b><p>${h(d.t)}</p>${coda || ''}</div>`;
    if (gia) { if (aperto) n.push(dubbio()); }   /* chi l’ha già corretto lo dice la nota qui sotto */
    else if (r) n.push(glossa(r, l.scelta === 'tieni' ? `<p>${nome(l.g)}: per ${CLIENTI[l.cl].n} non vale.</p>` : ''));
    else if (aperto) {
      const simile = regolePer(d, l.cl).proponi;
      n.push(dubbio(l.st === 'garante' && l.g === S.io && !regola(d.k) ? `<p class="nasce">Che cosa succede dopo ${info(`Se ${h(d.se)}, proponi una regola: «${h(LEZIONI[d.k].t)}» Se no, ${CLIENTI[l.cl].n} leggerà il dubbio.`, 'Che cosa succede dopo la scelta')}</p>` : ''));
      if (simile) n.push(glossa(simile, `<p><b>Non applicata:</b> ${CLIENTI[l.cl].n} è di un altro settore. È solo un suggerimento.</p>`));
    } else if (l.scelta === 'togli') {
      /* Finché la regola aspetta l’Officina, chi ha corretto può scrivere il perché con parole sue. */
      const nata = S.regole.find(x => x.k === d.k && x.nata === l.id), R = nata || l.sua || LEZIONI[d.k];
      n.push(`<div class="glossa"><p><b>${nome(l.g)}</b> ${h(d.fatto)}.</p>${nata?.stato === 'attesa' && l.g === S.io
        ? `<label class="frase"><span>Regola proposta: cambiala pure</span><textarea data-c="frase" data-id="${l.id}" data-k="${h(nata.k)}" rows="6">${h(`${R.t} ${R.perche}`.trim())}</textarea></label>` : `<q>${h(R.t)}</q><p>${h(R.perche)}</p>`}</div>`);
    } else if (l.scelta === 'tieni') n.push(`<div class="nota"><p><b class="g">${nome(l.g)}</b> ${h(d.tenuto)}. Il punto dubbio era: ${h(minuscola(d.t))}</p></div>`);
  }
  for (const x of [B, ...(B.li || [])]) if (x.regola && presente(l, x) && regola(x.regola)) n.push(glossa(regola(x.regola)));
  if (aperto) for (const x of doc.note || []) if (x.b === b) n[B.tr ? 'unshift' : 'push'](`<div class="nota"><b>Da guardare</b><p>${h(x.t)}</p></div>`);
  for (const [k, m] of Object.entries(l.mod)) if (k.split('-')[0] === String(b))
    n.push(`<div class="nota"><p><b class="${m.da === l.p ? 'p' : 'g'}">${nome(m.da)}</b> ${m.via ? 'ha tolto questo punto' : 'ha riscritto questo punto'}.${m.perche ? ` ${h(m.perche)}` : ''}</p></div>`);
  return n.join('');
}
/* Che cosa pensava la persona prima dell’AI. Se nella demo non l’ha scritto nessuno, c’è una frase pronta e lo si dice. */
const pensato = (chi, scritto, pronto) => `<dt>${chi}${scritto == null ? ' <small>(esempio)</small>' : ''}</dt><dd>${scritto ?? pronto ? `«${h(scritto ?? pronto)}»` : 'Niente di scritto'}</dd>`;
function margineGiudizio(l, doc) {
  const G = nome(l.g), C = CLIENTI[l.cl].n, punti = 1 + (doc.note || []).length, sup = supplente(l);
  const attesa = `<dl>${pensato(`Prima di leggere ${l.g === S.io ? 'ti aspettavi' : 'si aspettava'}`, l.attesa, doc.attesa)}</dl>`;
  if (l.g === S.io && l.st === 'garante') return `<h2 class="g">${G}, Garante ${info(`Rispondi del giudizio, davanti a ${C}. L’AI segnala ${quanti(punti, 'punto', 'punti')}, ma può sbagliare altrove.`)}</h2>
    <p>Tocca una frase per correggerla.</p>${attesa}`;
  return `<h2 class="g">${G}, Garante ${info(`${l.st === 'pronto' ? 'Risponde' : 'Risponderà'} del giudizio, anche davanti a ${C}. ${G} ${perche(l.g, l.tipo, l.cl)}.`)}</h2>${l.st === 'pronto' ? attesa : ''}${l.st === 'garante' ? `<p>Firma entro ${quando(l.scade)}${sup ? `, poi passa a ${nome(sup)}` : ''}.</p>${sup ? `<button class="link" data-a="tempo" data-id="${l.id}">Demo: fai passare un giorno</button>` : ''}` : ''}`;
}
/* Il margine sinistro: come è stata usata l’AI. */
function margineAI(l, doc) {
  const mia = (l.st === 'bozza' || l.st === 'interno') && l.p === S.io, tolti = dettoTolti(l.tolti);
  const altre = l.regola || !doc.dubbio ? [] : S.regole.filter(r => r.stato !== 'attesa' && r.tipo === l.tipo && LEZIONI[r.k] && !inAmbito(r, l.cl));
  const giorno = new Date(l.consegna - new Date(l.consegna).getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
  const chiesto = mia && apri?.richiesta
    ? `<form class="corr p" data-f="richiesta" data-id="${l.id}"><label class="sr" for="chiesto">La tua richiesta</label><textarea id="chiesto" name="chiesto" rows="3" required>${h(l.chiesto)}</textarea>
      <div class="fila"><button class="btn p">Tieni</button><button type="button" class="link" data-a="chiudi">Annulla</button></div></form>`
    : `«${h(l.chiesto)}» <span class="fila">${mia ? '<button class="link" data-a="cambiaRichiesta">Correggila</button>' : ''}<button class="link" data-a="richiesta" data-id="${l.id}">Testo per l’AI</button></span>`;
  return `<a class="torna" href="#/lavori">${icona('indietro', 16)} Lavori</a>
    <div class="uso"><h2 class="p">${nome(l.p)}, Pilota ${info(`${mia ? 'Rispondi' : 'Risponde'} di come è stata usata l’AI: richiesta, dati, fonti.`)}</h2>
      ${mia ? '<p>Tocca una frase per riscriverla.</p>' : ''}
      <dl><dt>Richiesta</dt><dd>${chiesto}</dd>${tolti ? `<dt>Tolto prima dell’AI</dt><dd>${maiuscola(tolti)}.${mia ? ' Rileggi: qualcosa può sfuggire.' : ''}</dd>` : ''}
      ${l.g ? pensato(`Prima dell’AI ${l.p === S.io ? 'pensavi' : 'pensava'}`, l.idea, doc.idea) : ''}</dl></div>
    <div class="resto"><div class="solo-largo">${piega(`Fonti <i>${doc.fonti.length}</i>`, `<ol class="fonti">${doc.fonti.map(f => `<li>${h(f)}</li>`).join('')}</ol>`)}</div>
      ${tolti ? '' : piega('Dati tolti <i>0</i>', `<p>Non ho trovato dati da togliere.${mia ? ' Rileggi la richiesta: qualcosa può sfuggire.' : ''}</p>`)}
      ${altre.length ? piega(`Regole non applicate <i>${altre.length}</i>`, `<p>${altre.map(r => `«${h(r.t)}» Vale per ${h(ambito(r))}.`).join('<br>')}</p>`) : ''}
      ${l.st === 'interno' ? '' : piega(`Consegna <i>${quando(l.consegna, false)}</i>`, l.st === 'pronto' ? `<p>${data(l.consegna)}</p>` : `<label for="consegna">Consegna a ${CLIENTI[l.cl].n}</label><input type="date" id="consegna" data-id="${l.id}" value="${giorno}">`)}
      ${piega(`Storia <i>${l.storia.length}</i>`, `<ol class="storia">${l.storia.map(e => `<li>${e.chi ? `<b>${nome(e.chi)}</b> ` : ''}${h(e.t)}<span>${quando(e.q)}</span></li>`).join('')}</ol>`)}
      <p class="simulata">Bozza simulata: nessuna AI è collegata.</p>
      ${mia && l.st === 'bozza' && !l.rimando ? `<button class="link" data-a="butta" data-id="${l.id}">Butta la bozza</button>` : ''}</div>`;
}
function paginaLavoro(id) {
  const l = lavoro(id);
  if (!l) return `<section class="colonna"><h1>Questo lavoro non c’è</h1>
    <p>Forse la demo è ripartita da capo.</p><a class="btn" href="#/lavori">Vai ai lavori</a></section>`;
  const doc = documento(l), C = CLIENTI[l.cl];
  const righe = doc.blocchi.map((B, b) => [blocco(l, doc, b), noteDi(l, doc, b), !!B.tr, doc.dubbio?.b === b]).filter(x => x[0]), n = righe.length + 2;
  const anima = appena?.id === l.id && appena.chi === 'g' && !appena.vista;
  return `<article class="tavola${anima ? ' anima' : ''}${l.st === 'bozza' && l.p === S.io ? ' tocca-pilota' : ''}" style="--n:${n}" aria-label="${h(titolo(l))}">
    <header class="foglio capo"><p>${l.st === 'interno' ? 'Uso interno' : `Per ${C.n}`} <span>${l.id}, ${data(l.nato)}</span></p><h1>${h(doc.titolo)}</h1>
      <p class="sotto">${h(doc.sotto)}</p></header>
    <aside class="margine g" style="grid-row:1"><div class="nota">${l.g ? margineGiudizio(l, doc) : '<h2>Nessuna firma</h2><p>Appunti, mail e bozze interne restano in azienda. Il cliente non li usa per decidere.</p>'}</div></aside>
    ${righe.map(([testo, nota, tab, punto], i) => `<div class="foglio${punto ? ' punto' : ''}" style="grid-row:${i + 2}">${testo}</div>${nota ? `<aside class="margine g${tab ? ' basso' : ''}" style="grid-row:${i + 2}">${nota}</aside>` : ''}`).join('')}
    <div class="foglio piede" style="grid-row:${n}"><h2 class="solo-stretto">Fonti</h2>
      <ol class="fonti solo-stretto">${doc.fonti.map(f => `<li>${h(f)}</li>`).join('')}</ol></div>
    <aside class="margine p">${margineAI(l, doc)}</aside>
  </article>${rigaFirme(l)}`;
}

/* La riga delle firme resta sempre in vista. Il Garante sceglie proprio dove firma. */
function rigaFirme(l) {
  if (l.st === 'interno') return `<section class="firme interna" id="firme" tabindex="-1" aria-label="Firme"><p><b>Resta in azienda:</b> nessuna firma.</p><button class="btn sec" data-a="copia" data-id="${l.id}">${icona('copia')} Copia il testo</button></section>`;
  const W = larghezza(), largo = W >= 900, nota = documento(l).note?.[0], C = CLIENTI[l.cl].n, P = nome(l.p), G = nome(l.g), sup = supplente(l), mia = toccaA(l) === S.io;
  const ora = appena?.id === l.id ? appena.chi : null, pronto = l.st === 'pronto', p = l.st !== 'bozza';
  const svg = largo
    ? rigaSvg(l.id, { W, H: 148, R: 84, cy: 62, bordo: Math.max(36, (W - 1180) / 2), scala: .74, base: 84, p: p && l.p, g: pronto && l.g, anima: ora ? 'anima-' + ora : '' })
    : ora ? rigaSvg(l.id, { W: Math.min(W, 560), ...(innerHeight < 740 ? { H: 104, R: 46, cy: 51, base: 84 } : { H: 138, R: 60, cy: 66, base: 108 }), bordo: 16, scala: W < 380 ? .44 : .5, p: l.p, g: pronto && l.g, anima: 'anima-' + ora }) : '';
  const piccolo = largo || ora ? '' : sigillo(l.id, p, pronto, 44);
  const ritira = ora && prima ? '<button class="link" data-a="annulla">Annulla la firma</button>' : '';
  let sx = '', dx = '', sotto = '';
  if (l.st === 'bozza') {
    sx = mia ? `${l.rimando ? `<p><b class="g">${nome(l.rimando.da)}:</b> «${h(l.rimando.t)}»</p>` : nota ? `<p><b>Da guardare prima.</b> ${h(nota.t)}</p>` : ''}<div class="fila"><button class="btn p alto" data-a="firmaP" data-id="${l.id}">Firma e ${l.rimando ? 'rimanda' : 'manda'} ${ad(G)}</button>${info('Firmando dici che richiesta, dati e fonti sono in ordine.', 'Che cosa firmi')}</div>`
      : `<p><b>Aspetta la firma di ${P}.</b></p>${guardaCome(l.p)}`;
    dx = `<p>Poi tocca a <b class="g">${G}</b> ${info(`Ha ${giorniFirma() > 1 ? 'due giorni lavorativi' : 'un giorno lavorativo'}.${sup ? ` Se non può, firma ${nome(sup)}.` : ''}`, 'Quanto tempo ha')}</p>`;
  } else if (l.st === 'garante') {
    sx = largo ? `<p class="didascalia">${P} ha firmato ${quando(l.firmaP)}</p>` : '';
    dx = mia ? scelta(l) : `<div class="testo">${piccolo}<p><b>Ora tocca a <span class="g">${G}</span>.</b> Risponde entro ${quando(l.scade)}.</p></div>
      <div class="fila">${guardaCome(l.g)}${ritira}</div>`;
  } else {
    if (largo) { sx = `<p class="didascalia"><b>${P}</b> risponde di come è stata usata l’AI</p>`; dx = `<p class="didascalia"><b>${G}</b> risponde del giudizio</p>`; }
    const altro = daFare(S.io)[0], messaggio = !ora ? '' : l.proposte ? `La tua correzione va in Officina, ${quando(officinaIl())}.` : l.contro ? `La regola torna in Officina, ${quando(officinaIl())}: per ${C} non vale.` : '';
    sotto = `<div class="esito">${piccolo}<p><b class="st-pronto">Due firme: pronto per ${C}.</b> ${messaggio}</p>
      <div class="fila"><a class="btn alto" href="#/cliente/${l.id}">Apri la pagina per ${C}</a>${ora && messaggio ? `<button class="link" data-a="chi" data-v="luca">Guarda come Luca</button>` : altro ? `<a class="link" href="#/lavori/${altro.id}"><span>Prossimo da firmare<span class="extra">: ${h(titolo(altro))}</span></span></a>` : ''}${ritira}</div></div>`;
  }
  return `<section class="firme ${largo ? 'larga' : 'stretta'} st-${l.st}" id="firme" tabindex="-1" aria-label="Firme">${svg}${sx || dx ? `<div class="posto"><div class="lato sx">${sx}</div>
    <div class="lato dx">${dx}</div></div>` : ''}${sotto}</section>`;
}
function scelta(l) {
  const d = documento(l).dubbio, C = CLIENTI[l.cl].n, r = l.regola && regola(l.regola), altri = supplente(l);
  if (apri?.rimanda) return `<form class="torna-indietro" data-f="rimanda" data-id="${l.id}"><label for="motivo"><b>Che cosa deve rivedere ${nome(l.p)}?</b></label>
    <div class="fila"><input id="motivo" name="motivo" maxlength="140" required pattern=".*[^:\\s]\\s*" title="Completa la frase, così chi riceve sa che cosa cambiare." autocomplete="off"><button class="btn g">Rimanda</button></div>
    <div class="fila">${['Manca una fonte: ', 'Rivedi i prossimi passi: ', 'Parliamone a voce'].map(t => `<button type="button" class="chip" data-a="motivo" data-v="${t}">${t.replace(': ', '')}</button>`).join('')}<button type="button" class="link" data-a="chiudi">Annulla</button></div></form>`;
  /* Se il punto dubbio è già stato corretto a mano, la domanda è un’altra: va bene così? */
  const gia = giaToccato(l), fatto = gia && (gia.via ? 'tolto' : 'riscritto'), mie = Object.values(l.mod).filter(m => m.da === S.io).length;
  const domanda = gia ? `${gia.da === S.io ? 'Hai' : `${nome(gia.da)} ha`} già ${fatto} il punto dubbio. Va bene?` : !r ? d.chiede : r.da === S.io ? `La tua regola vale anche per ${C}?` : `La regola di ${nome(r.da)} vale anche per ${C}?`;
  const [no, si] = gia ? ['Va bene: firma', 'Rimetti e firma'] : r ? ['Vale: firma', 'Non vale: firma'] : [d.no, d.si];
  const b = (v, t) => `<button class="btn g alto" data-a="firmaG" data-v="${v}" data-id="${l.id}">${t}</button>`;
  return `<div class="testo"><div><h2>${h(domanda)}</h2><p>${h(r ? r.t : d.t)} <button class="vedi" data-a="mostra">Vedi nel testo</button> <b>Firmi tutto il documento${mie ? `, con ${quanti(mie, 'correzione tua', 'correzioni tue')}` : ', non solo questo punto'}.</b></p></div></div>
    <div class="scelte">${b('togli', no)}${b('tieni', si)}</div>
    <div class="fila"><button class="link" data-a="rimanda">Rimanda ${ad(nome(l.p))}</button>${altri ? `<button class="link" data-a="passa" data-id="${l.id}">Non posso: passa ${ad(nome(altri))}</button>` : ''}</div>`;
}

/* La pagina per il cliente: il documento finito, che cosa ha fatto l’AI, che cosa hanno fatto le persone. */
function paginaCliente(id) {
  const l = lavoro(id);
  if (!l) return paginaLavoro(id);
  if (l.st !== 'pronto') return `<section class="colonna"><h1>Non può ancora partire</h1>
    <p>${l.st === 'interno' ? 'È un lavoro interno: non ha una pagina per il cliente.' : `Manca ${l.st === 'garante' ? `la firma di ${nome(l.g)}` : 'tutto il controllo'}. Senza due firme non c’è una pagina per il cliente.`}</p><a class="btn" href="#/lavori/${l.id}">Torna al documento</a></section>`;
  const doc = documento(l), C = CLIENTI[l.cl], G = nome(l.g), P = nome(l.p);
  const gia = giaToccato(l, doc), k = chiaveDubbio(doc), altri = chi => Object.entries(l.mod).filter(([x, m]) => x !== k && m.da === chi).length, sue = altri(l.g), pilota = altri(l.p);
  const chi = gia ? `${nome(gia.da)} ${gia.via ? h(doc.dubbio.cliente.togli) : 'ha riscritto il punto più delicato della bozza.'}${gia.da === l.p ? ` ${G} ha controllato.` : ''}` : `${G} ${h(doc.dubbio.cliente[l.scelta])}`;
  const testo = doc.blocchi.map((_, b) => blocco(l, doc, b, true)).join(''), stima = testo.match(/\bstima\b|\bCirca\b/), stime = stima ? ` Dove leggete «${minuscola(stima[0])}», il numero è suo, da confermare.` : '';
  return `<nav class="azioni" aria-label="Azioni sulla pagina"><a class="link" href="#/lavori/${l.id}">${icona('indietro', 16)} Torna al documento</a><span class="fila"><button class="btn sec" data-a="copia" data-id="${l.id}">${icona('copia')} Copia il testo</button><button class="btn" data-a="stampa">${icona('stampa')} Stampa o PDF</button></span></nav>
  <article class="cliente"><header><p>Preparato per ${C.n} <span>${data(l.firmaG)}</span></p><h1>${h(doc.titolo)}</h1><p class="sotto">${h(doc.sotto)}</p></header>
    ${testo}
    <section class="origine"><h2>Come è nato questo documento</h2>
      <div class="tre"><p><b class="p">L’AI</b> ha preparato la prima bozza da ${quanti(doc.fonti.length, 'fonte', 'fonti')}. Non ha visto il nome della vostra impresa.${stime}${pilota ? ` ${P} ha riscritto ${quanti(pilota, 'punto', 'punti')}.` : ''}</p>
      <p><b class="g">Le persone.</b> ${chi}${sue ? ` ${G} ha corretto anche ${quanti(sue, 'altro punto', 'altri punti')}.` : ''}</p>
      <p><b>Chi ne risponde.</b> ${G}, per tutto il documento: ${l.g === 'elena' ? 'è nella direzione dello studio' : perche(l.g, l.tipo, l.cl)}. Un dubbio? ${l.g}@studio.example</p></div>
      <ol class="fonti">${doc.fonti.map(f => `<li>${h(f)}</li>`).join('')}</ol></section>
    <footer>${rigaSvg(l.id, { W: 640, H: 128, R: 56, cy: 62, bordo: 14, scala: .62, base: 76, p: l.p, g: l.g })}
      <div class="coppia"><p><b>${P}</b> ha preparato la bozza con l’AI</p><p><b>${G}</b> ne risponde davanti a voi</p></div>
      <p class="esempio">${l.id}. Esempio didattico: persone, dati e fonti sono inventati.</p></footer></article>`;
}

/* ==================== schermate: il resto ==================== */
let vista = { filtro: 'tutti', q: '' };
const chip = (a, v, t, extra = '') => `<button class="chip" data-a="${a}" data-v="${v}"${extra}>${t}</button>`;
const sezione = (t, html, extra = '') => `<section class="blocco"><div class="testata"><h2>${t}</h2>${extra}</div>${html}</section>`;

/* La prima volta: il problema, i due ruoli, che cosa fare. */
function inizio() {
  const W = Math.min(larghezza() - 40, 1160), f = Math.min(1, W / 1000);
  const segno = larghezza() > 760 ? { W, H: 286 * f, R: 132 * f, cy: 140 * f, bordo: 26 * f, scala: 1.24 * f, base: 176 * f } : { W, H: 168, R: W * .185, cy: W * .2, bordo: 0, scala: W / 700, base: W * .4 };
  const aMeta = S.giro.passo > 0 && S.giro.passo < 7 && !S.giro.chiuso;
  return `<section class="inizio"><h1>L’AI scrive bene anche quando sbaglia.</h1>
    <p class="guida">Per questo un documento con cui un cliente decide parte solo con due firme.</p>
    ${rigaSvg(42, { ...segno, p: 'anna', g: 'marco', anima: 'anima-pg' })}
    <div class="ruoli"><p><b class="p">Il Pilota</b> usa l’AI e risponde di richiesta, dati e fonti.</p>
      <div class="avvio"><button class="btn alto" data-a="comincia">Comincia la demo guidata</button><button class="link" data-a="salta">${aMeta ? 'Riprendi da dove eri' : 'Esplora da solo'}</button></div>
      <p><b class="g">Il Garante</b> conosce il cliente e risponde del giudizio.</p></div>
    <p class="nota-demo">Sei passi, circa un minuto. Persone e dati sono inventati.</p></section>`;
}

/* La frase sotto il campo: l’app dice che cosa ha capito prima di fare qualsiasi cosa. */
function lettura(r) {
  const tolti = dettoTolti(r.tolti), scelte = (a, v) => `<div class="fila">${v.map(([k, t]) => chip(a, k, t)).join('')}</div>`;
  const TUTTI = Object.entries(TIPI).map(([k, t]) => [k, t.n]), CHI = (r.clienti?.length ? r.clienti : Object.keys(CLIENTI)).map(k => [k, CLIENTI[k].n]);
  let via = tolti ? `<p>Prima di usare l’AI tolgo <b>${tolti}</b>.</p>` : '';
  if (!r.testo) return `<p>Oppure prova con:</p>${scelte('pronto', PRONTI.map((p, i) => [i, `${TIPI[p.tipo].n} per ${CLIENTI[p.cl].n}`, p]).filter(x => !S.lavori.some(l => l.tipo === x[2].tipo && l.cl === x[2].cl)).slice(0, 3))}`;
  if (r.rosso === 'dati') return '<p class="rosso"><b>Rosso: l’AI si ferma.</b> Contratti, stipendi, password, salute, curriculum e dati riservati non entrano nell’AI. Togli quella parte, oppure fai questo lavoro a mano.</p>';
  if (r.rosso) return '<p class="rosso"><b>Rosso: l’AI si ferma.</b> Le decisioni su persone e clienti le prende una persona. L’AI può preparare il documento che aiuta a decidere.</p>';
  if (r.tipo && r.cl) {
    const T = TIPI[r.tipo], C = CLIENTI[r.cl].n, gia = giaFatto(r), g = !T.interno && garanti(r.tipo, r.cl, S.io)[0];
    if (gia) via += `<p>C’è già: <a href="#/lavori/${gia.id}">${titolo(gia)}, ${data(gia.nato)}</a>.</p>`;
    if (T.interno) return `<p class="verde"><b>Verde.</b> Preparo ${T.un} con ${C}. Resta in azienda: nessuna firma.</p>${via}`;
    if (r.entro) via = `<p>Consegna <b>${quando(r.entro, false)}</b>.${r.entro < lavorativo(Date.now(), giorniFirma()) + ORA ? ` Dillo ${ad(nome(g))}: di solito ha ${giorniFirma() > 1 ? 'due giorni' : 'un giorno'} per firmare.` : ''}</p>${via}`;
    return `<p class="giallo"><b>Giallo.</b> Preparo ${T.un} per ${C}. ${r.forzato ? 'Hai scritto «interna», ma parla di un cliente: nel dubbio' : `${C} la userà per decidere:`} servono due firme, la tua e quella di <b class="g">${nome(g)}</b>, che ${perche(g, r.tipo, r.cl)}.</p>${via}`;
  }
  if (r.fuori) return `<p>${r.fuori} In questa demo so fare cinque lavori:</p>${scelte(r.cl ? 'conTipo' : 'completa', r.cl ? TUTTI : TUTTI.map(x => [x[1], x[1]]))}`;
  if (r.tipo) return `<p>${r.clienti.length > 1 ? 'Un documento per ogni cliente. Da quale cominci?' : `<b>${TIPI[r.tipo].n}</b>: per quale cliente? Nella demo ce ne sono quattro.`}</p>${scelte('conCliente', CHI)}${via}`;
  if (r.cl) return `<p>Che cosa serve per <b>${CLIENTI[r.cl].n}</b>? In questa demo so fare cinque lavori:</p>${scelte('conTipo', TUTTI)}${via}`;
  return `<p>In questa demo so fare cinque lavori. Quale ti serve?</p>${scelte('completa', TUTTI.map(x => [x[1], x[1]]))}${via}`;
}
const giaFatto = r => S.lavori.find(l => l.tipo === r.tipo && l.cl === r.cl);
const chiedi = titolo => `<section class="chiedi"><${titolo}>Che cosa prepariamo?</${titolo}>
  <form class="campo" id="chiedi" data-f="chiedi"><label class="sr" for="q">La tua richiesta</label><input id="q" name="q" placeholder="Scrivilo come lo diresti a un collega" autocomplete="off" enterkeyhint="go"><button class="btn">Prepara</button></form>
  <div id="lettura" aria-live="polite">${lettura({})}</div>
  <label class="idea" id="idea" hidden><span><b>Prima la testa, poi l’AI.</b> Che cosa ti aspetti? Una riga basta.</span><input form="chiedi" name="idea" maxlength="160" autocomplete="off" enterkeyhint="go"></label></section>`;

function riassunto(l) {
  if (l.st === 'interno') return `Di ${nome(l.p)}. Resta in azienda`;
  if (l.st === 'pronto') return `Firmato da ${nome(l.p)} e ${nome(l.g)}, ${quando(l.firmaG)}`;
  if (l.st === 'bozza') return l.rimando ? `${nome(l.rimando.da)} l’ha rimandato: «${h(l.rimando.t)}»` : `Aspetta la firma di ${l.p === S.io ? 'chi l’ha chiesto: tu' : nome(l.p)}`;
  return l.g === S.io ? `Da ${nome(l.p)}. Rispondi entro ${quando(l.scade)}` : `Aspetta ${nome(l.g)}, entro ${quando(l.scade)}`;
}
const STATI = { bozza: 'Da firmare', garante: 'Manca una firma', pronto: 'Pronto', interno: 'Uso interno' };
const attesaDi = l => `<form class="attesa" data-f="attesa" data-id="${l.id}"><label><span><b>Prima di leggere:</b> che cosa ti aspetti?</span><input name="attesa" maxlength="160" placeholder="Una riga basta" autocomplete="off" enterkeyhint="go"></label><button class="btn sec">Apri</button></form>`;
const voce = (l, firma) => `<li><a class="voce" href="#/lavori/${l.id}">${sigillo(l.id, l.st === 'garante' || l.st === 'pronto', l.st === 'pronto')}
  <span class="cosa"><b>${titolo(l)}${S.lavori.filter(x => titolo(x) === titolo(l)).length > 1 ? ` <i>${l.id}</i>` : ''}</b><small>${riassunto(l)}</small></span><span class="fine">${l.st === 'interno' ? '' : `Consegna ${quando(l.consegna, false)}`}</span>${icona('avanti', 18)}</a>${firma ? attesaDi(l) : ''}</li>`;
const elenco = (v, firma) => `<ul class="voci">${v.map(l => voce(l, firma)).join('')}</ul>`;
const occasione = o => { const gia = S.lavori.find(l => l.tipo === 'opportunita' && l.cl === o.cl); return `<li class="occasione"><span class="cosa"><b>${o.t}</b><small>Per ${CLIENTI[o.cl].n}, entro ${ilGiorno(traGiorni(o.giorni))}</small></span>${gia ? `<a class="link" href="#/lavori/${gia.id}">${gia.st === 'pronto' ? 'Scheda pronta' : 'Scheda in corso'}</a>` : puoChiedere() ? `<button class="link" data-a="occasione" data-v="${o.cl}" aria-label="Prepara la scheda: ${h(o.t)}">Prepara la scheda</button>` : ''}</li>`; };

function oggi() {
  if (!S.visto) return inizio();
  if (S.io === 'luca') return officina();
  const fare = daFare(S.io), firmare = fare.filter(l => l.st === 'garante'), bozze = fare.filter(l => l.st === 'bozza');
  const corso = S.lavori.filter(l => l.p === S.io && l.st === 'garante'), pronti = S.lavori.filter(l => l.st === 'pronto' && (l.p === S.io || l.g === S.io)).slice(0, 3);
  const corretti = S.lavori.filter(l => l.p === S.io && l.st === 'pronto' && ((l.scelta === 'togli' && !l.regola) || Object.values(l.mod).some(m => m.da === l.g))).slice(0, 2);
  const lezione = l => { const d = documento(l).dubbio, L = l.scelta === 'togli' && !l.regola && LEZIONI[d.k], m = Object.values(l.mod).find(x => x.da === l.g);
    return `<li><a class="lezione" href="#/lavori/${l.id}"><q>${h(L ? L.t : m.perche || 'Ha riscritto un punto.')}</q><small><b>${nome(l.g)}</b>, correggendo ${titolo(l)}</small></a></li>`; };
  /* Chi corregge vede la sua esperienza al lavoro: è il riconoscimento, non un conteggio delle firme. */
  const mie = S.regole.filter(r => r.da === S.io && inUso(r) && r.usi).sort((a, b) => !!b.nata - !!a.nata || b.usi - a.usi).slice(0, 2);
  const servita = r => `<li><a class="lezione" href="#/regole"><q>${h(r.t)}</q><small>Ha già corretto <b>${quanti(r.usi, 'bozza', 'bozze')}</b> dei colleghi</small></a></li>`;
  const primaFirma = firmare.length ? `<section class="blocco"><div class="testata"><h1>${firmare.length === 1 ? 'Un documento aspetta' : `${firmare.length} documenti aspettano`} la tua firma</h1></div>${elenco(firmare, true)}</section>` : '';
  const conf = S.regole.filter(r => r.stato === 'attesa' && mancano(r).includes(S.io));
  const daConfermare = conf.length ? `<a class="invito" href="#/officina"><span><b>${quanti(conf.length, 'correzione aspetta', 'correzioni aspettano')} la tua conferma</b><small>In Officina, ${quando(officinaIl())}</small></span>${icona('avanti')}</a>` : '';
  return `<div class="pagina oggi"><div class="principale">${primaFirma}${daConfermare}${chiedi(firmare.length ? 'h2' : 'h1')}
      ${bozze.length ? sezione('Da rileggere e firmare', elenco(bozze)) : ''}${corso.length ? sezione('In attesa della seconda firma', elenco(corso)) : ''}${pronti.length ? sezione('Pronti per il cliente', elenco(pronti)) : ''}${S.io === 'elena' ? decisioni() : ''}</div>
    <div class="accanto">${mie.length ? sezione('La tua esperienza al lavoro', `<ul class="lezioni">${mie.map(servita).join('')}</ul>`) : ''}${corretti.length ? sezione('Che cosa hanno corretto', `<ul class="lezioni">${corretti.map(lezione).join('')}</ul>`) : ''}
      ${sezione('Occasioni in scadenza', `<ul class="occasioni">${OPPORTUNITA.slice(0, 2).map(occasione).join('')}</ul>`)}</div></div>`;
}

const FILTRI = [['tutti', 'Tutti', () => true], ['miei', 'Tocca a me', l => toccaA(l) === S.io], ['corso', 'In corso', l => l.st === 'bozza' || l.st === 'garante'], ['pronti', 'Pronti', l => l.st === 'pronto']];
function righeLavori() {
  const f = FILTRI.find(x => x[0] === vista.filtro)[2], q = vista.q.trim().toLowerCase();
  const ordine = { bozza: 0, garante: 0, pronto: 1, interno: 2 };
  const v = S.lavori.filter(f).filter(l => !q || [titolo(l), l.id, nome(l.p), l.g && nome(l.g), documento(l).titolo, l.chiesto].join(' ').toLowerCase().includes(q))
    .sort((a, b) => ordine[a.st] - ordine[b.st] || (a.st === 'garante' || a.st === 'bozza' ? a.consegna - b.consegna : b.nato - a.nato));
  if (!v.length) return `<p class="vuoto">${q ? `Nessun lavoro con «${h(vista.q)}».` : vista.filtro === 'miei' ? 'Niente da firmare. Bene così.' : 'Qui non c’è ancora nulla.'}</p>`;
  return `<table class="lista"><thead><tr><th scope="col"><span class="sr">Firme</span></th><th scope="col">Documento</th><th scope="col">Pilota</th><th scope="col">Garante</th><th scope="col">A che punto è</th><th scope="col">Consegna</th></tr></thead><tbody>${v.map(l => `<tr data-a="apriLavoro" data-v="${l.id}">
    <td>${sigillo(l.id, l.st === 'garante' || l.st === 'pronto', l.st === 'pronto', 40)}</td><th scope="row"><a href="#/lavori/${l.id}">${titolo(l)}</a><small>${l.id}</small></th><td>${nome(l.p)}</td><td>${l.g ? nome(l.g) : '–'}</td>
    <td><b class="st-${l.st}">${toccaA(l) === S.io ? 'Tocca a te' : STATI[l.st]}</b><small>${l.st === 'garante' ? `${nome(l.g)}, entro ${quando(l.scade)}` : l.st === 'pronto' ? quando(l.firmaG) : l.st === 'bozza' && l.rimando ? `rimandato da ${nome(l.rimando.da)}` : ''}</small></td><td>${l.st === 'interno' ? '–' : quando(l.consegna, false)}</td></tr>`).join('')}</tbody></table>`;
}
function lavori(id) {
  if (id) return paginaLavoro(id);
  return `<div class="pagina"><div class="testata"><h1>Lavori</h1></div>
    <div class="filtri"><div class="gruppo" role="group" aria-label="Mostra">${FILTRI.map(([k, t, f]) => `<button data-a="filtro" data-v="${k}" aria-pressed="${vista.filtro === k}">${t} <span>${S.lavori.filter(f).length}</span></button>`).join('')}</div>
      <label class="trova">${icona('cerca')}<span class="sr">Cerca fra i lavori</span><input id="trova" type="search" placeholder="Cliente, documento, persona" value="${h(vista.q)}"></label></div>
    <div class="carta" id="righe">${righeLavori()}</div></div>`;
}

function clienti(id) {
  const k = CLIENTI[id] ? id : larghezza() >= 860 ? 'faro' : null, c = CLIENTI[k];
  const lista = `<nav class="lato-clienti" aria-label="Clienti"><ul>${Object.entries(CLIENTI).map(([x, y]) => `<li><a href="#/clienti/${x}"${x === k ? ' aria-current="page"' : ''}><b>${y.n}</b><small>${y.fa}</small></a></li>`).join('')}</ul></nav>`;
  if (!c) return `<div class="pagina"><div class="testata"><h1>Clienti ${info('Nomi in codice: quelli veri non entrano nell’AI.')}</h1></div>${lista}</div>`;
  const suoi = S.lavori.filter(l => l.cl === k), qui = S.regole.filter(r => inUso(r) && inAmbito(r, k)), esperto = garanti('mercati', k, null)[0];
  return `<div class="pagina"><div class="testata"><h1>Clienti ${info('Nomi in codice: quelli veri non entrano nell’AI.')}</h1></div><div class="due-colonne">${lista}
    <div class="carta cliente-scheda"><h2>${c.n}</h2><p>${maiuscola(c.fa)}. ${c.vuole} <b class="g">${nome(esperto)}</b> ${perche(esperto, 'mercati', k)}.</p>
      ${puoChiedere() ? `<div class="fila"><b>Prepara</b> ${Object.entries(TIPI).filter(([t]) => t !== 'opportunita').map(([t, T]) => `<button class="chip" data-a="subito" data-v="${t}" data-cl="${k}">${T.n}</button>`).join('')}</div>` : ''}
      <h3>Occasioni</h3><ul class="occasioni">${OPPORTUNITA.filter(o => o.cl === k).map(occasione).join('')}</ul>
      <h3>Lavori</h3>${suoi.length ? elenco(suoi) : '<p class="vuoto">Ancora nessun lavoro.</p>'}
      ${piega(`Regole che valgono per ${c.n} <i>${qui.length}</i>`, `<ul class="brevi">${qui.map(r => `<li><q>${h(r.t)}</q> <small>${nome(r.da)}, ${h(ambito(r))}</small></li>`).join('')}</ul>`)}</div></div></div>`;
}

/* ---------- regole comuni e Officina ---------- */
function regole() {
  const attesa = S.regole.filter(r => r.stato === 'attesa'), rivedere = S.regole.filter(r => r.stato === 'rivedere');
  const origine = r => r.nata && lavoro(r.nata) ? `Nata correggendo <a href="#/lavori/${r.nata}">${titolo(lavoro(r.nata))}</a>.` : 'Scritta prima di partire.';
  const riga = r => `<li><details class="piega regola"><summary><span><q>${h(r.t)}</q><small><b>${nome(r.da)}</b>, per ${h(ambito(r))}</small></span>${icona('giu', 16)}</summary><div><p>${h(r.perche)}</p><small>${origine(r)}${r.si?.length ? ` Confermata da ${elenca(r.si.map(nome))}.` : ''} ${r.usi ? `Usata ${quanti(r.usi, 'volta', 'volte')}` : 'Vale dalla prossima bozza'}, si rivede ${r.stato === 'rivedere' ? 'alla prossima Officina' : `a ${mese(r.rev)}`}.</small></div></details></li>`;
  const gruppi = Object.keys(TIPI).map(t => [t, S.regole.filter(r => inUso(r) && r.tipo === t)]).filter(g => g[1].length);
  return `<div class="pagina"><div class="testata"><h1>Regole comuni ${info('Un Garante corregge, gli altri confermano in Officina. Da lì la correzione arriva da sola nelle nuove bozze, nel suo ambito. Per partire ogni Garante ne ha scritte cinque: qui ne vedi alcune.', 'Come nasce una regola')}</h1><p>Le correzioni che valgono per tutti.</p></div>
    <a class="invito" href="#/officina"><span><b>Prossima Officina: ${quando(officinaIl())}</b><small>${quanti(attesa.length, 'correzione da confermare', 'correzioni da confermare')}, ${quanti(rivedere.length, 'regola da rivedere', 'regole da rivedere')}</small></span>${icona('avanti')}</a>
    <div class="carta quaderno">${gruppi.map(([t, v]) => `<section><h2>${TIPI[t].n}</h2>
      <ul class="regole">${v.map(riga).join('')}</ul></section>`).join('')}</div></div>`;
}
function effetto(r, cl) {
  const d = documento({ tipo: r.tipo, cl, nato: Date.now() }).dubbio;
  if (!LEZIONI[r.k]) return inAmbito(r, cl) ? ['ricorda', 'viene ricordata'] : ['nulla', 'non cambia nulla'];
  if (d?.k !== r.k && d?.simile !== r.k) return ['nulla', 'non cambia nulla'];
  return inAmbito(r, cl) ? ['applica', 'corregge la bozza'] : ['proponi', 'viene solo proposta'];
}
function officina() {
  const luca = S.io === 'luca', attesa = S.regole.filter(r => r.stato === 'attesa' || r.k === valida), rivedere = S.regole.filter(r => r.stato === 'rivedere');
  const id = r => r.k.replace(/\W/g, '');
  const vale = r => {
    const cl = lavoro(r.nata)?.cl || 'faro', v = [[{ cliente: cl }, `Solo ${CLIENTI[cl].n}`], [{ settore: CLIENTI[cl].settore }, maiuscola(SETTORI[CLIENTI[cl].settore])], [{}, maiuscola(TIPI[r.tipo].tutti)]];
    return `<div class="ambito"><span id="amb-${id(r)}">Vale per</span><div class="gruppo" role="group" aria-labelledby="amb-${id(r)}">
      ${v.map(([a, t]) => `<button data-a="ambito" data-k="${r.k}" data-v='${JSON.stringify(a)}' aria-pressed="${JSON.stringify(a) === JSON.stringify(r.amb)}"${luca || r.da === S.io ? '' : ' disabled'}>${t}</button>`).join('')}</div></div>`;
  };
  /* Chi conferma si vede per nome. Il Referente AI segna le conferme dette a voce, ogni Garante può mettere solo la sua. */
  const conferme = r => `<div class="conferme" role="group" aria-label="Chi conferma"><span class="firmata"><b>${nome(r.da)}</b> l’ha scritta</span>
    ${devono(r).map(k => luca || k === S.io ? `<button class="chip" data-a="conferma" data-k="${r.k}" data-v="${k}" aria-pressed="${!!r.si?.includes(k)}">${k === S.io ? 'Confermo' : `${nome(k)} conferma`}</button>` : `<span class="${r.si?.includes(k) ? 'firmata' : ''}">${r.si?.includes(k) ? `<b>${nome(k)}</b> conferma` : `Manca ${nome(k)}`}</span>`).join('')}
    ${luca && !mancano(r).length ? `<button class="btn" data-a="pubblica" data-k="${r.k}">Pubblica</button>` : ''}
    ${luca ? `<button class="link" data-a="scarta" data-k="${r.k}">Non confermata</button>` : r.da === S.io ? `<button class="link" data-a="scarta" data-k="${r.k}">Non proporla</button>` : ''}</div>`;
  const tocca = r => Object.keys(CLIENTI).filter(k => effetto(r, k)[0] === 'applica').map(k => CLIENTI[k].n);
  const nuova = r => r.k === valida ? `<li class="caso vale"><q>${h(r.t)}</q>${r.perche ? `<p>${h(r.perche)}</p>` : ''}
    <p class="ora"><b class="st-pronto">Ora è una regola comune.</b> Confermata da <b class="g">${elenca([r.da, ...(r.si || [])].map(nome))}</b>, vale per ${h(ambito(r))}.${tocca(r).length ? ` Corregge da sola le prossime bozze di ${elenca(tocca(r))}.` : ''}</p>
    <button class="link" data-a="annulla">Annulla</button></li>` : `<li class="caso"><q>${h(r.t)}</q>
    <p>Da una correzione di <b>${nome(r.da)}</b>: <a href="#/lavori/${r.nata}">${lavoro(r.nata) ? titolo(lavoro(r.nata)) : r.nata}</a>${r.perche ? ` ${info(h(r.perche), 'Perché')}` : ''}</p>${vale(r)}
    <ul class="effetti" aria-label="Che cosa cambia nelle prossime bozze">${Object.keys(CLIENTI).map(k => { const [come, t] = effetto(r, k); return `<li class="${come}"><b>${CLIENTI[k].n}</b> ${t}</li>`; }).join('')}</ul>${conferme(r)}</li>`;
  const vecchia = r => `<li class="caso"><q>${h(r.t)}</q>
    <p>Di <b>${nome(r.da)}</b>. Usata ${quanti(r.usi, 'volta', 'volte')}.${(r.contro || []).map(x => ` <b>${nome(x.da)}</b> ha scritto che per <a href="#/lavori/${x.l}">${CLIENTI[lavoro(x.l)?.cl || 'faro'].n}</a> non vale.`).join('')}</p>
    ${luca ? `<div class="conferme" role="group" aria-label="Che cosa dicono i Garanti"><span>I Garanti dicono:</span><button class="btn sec" data-a="ancora" data-k="${r.k}">Vale ancora</button><button class="btn sec" data-a="ritira" data-k="${r.k}">Si ritira</button></div>` : ''}</li>`;
  return `<div class="pagina"><div class="testata"><h1>Officina, ${quando(officinaIl())} ${info(`Trenta minuti ogni due settimane. Una coppia racconta una correzione, ognuno la prova su un suo lavoro, i Garanti confermano o scartano. ${luca ? 'Tu prepari e pubblichi: non decidi da solo.' : 'Poi Luca, il Referente AI, la pubblica.'} Per la demo è già aperta.`, 'Come funziona l’Officina')}</h1>
    <p>${luca ? 'Segna le conferme dette a voce dai Garanti.' : 'I Garanti decidono quali correzioni valgono per tutti.'}</p>${luca ? '' : guardaCome('luca')}</div>
    <div class="carta casi"><h2>Diventa una regola comune?</h2>${attesa.length ? `<ul>${attesa.map(nuova).join('')}</ul>` : '<p class="vuoto">Nessuna correzione in attesa. Arrivano qui quando un Garante corregge e firma.</p>'}</div>
    ${rivedere.length ? `<div class="carta casi"><h2>Vale ancora?</h2><ul>${rivedere.map(vecchia).join('')}</ul></div>` : ''}</div>`;
}

/* ---------- andamento: quattro indicatori, sul valore e non sull’uso ----------
   I numeri sono di tre mesi già chiusi. I lavori di questi giorni si vedono a parte: firmare in fretta non fa salire nulla. */
const inCorso = () => S.lavori.filter(l => l.st === 'bozza' || l.st === 'garante').length;
const tempo = m => (m >= 60 ? `${Math.floor(m / 60)} h ` : '') + (m % 60 ? `${m % 60} min` : '');
const decimale = n => n.toFixed(1).replace('.', ',');
function decisioni() {
  return sezione('Da decidere', `<ul class="decisioni">${DECISIONI.map(d => `<li><span class="cosa"><b>${d.t}</b><small>${d.d}</small></span>${S.decise[d.id] ? `<b class="st-pronto">${S.decise[d.id]}</b>` : `<span class="fila"><button class="btn sec" data-a="decidi" data-k="${d.id}" data-v="Sì">Sì</button><button class="btn sec" data-a="decidi" data-k="${d.id}" data-v="Non ora">Non ora</button></span>`}</li>`).join('')}</ul>`);
}
/* Un cerchio che si riempie a quarti. */
const quota = n => `<i class="quota" style="--n:${n ? n * 25 : 6}%"></i>`;
function andamento() {
  const { firmati, senza, errori, tempo: t, beneficio } = TRIMESTRE, corso = inCorso(), media = beneficio.voci.reduce((a, v) => a + v[1], 0) / 3;
  const segni = (n, c) => `<i class="${c}"></i>`.repeat(n);
  const riga = (n, d, grafico, valore, nota, altro) => `<li class="carta"><h2>${n} ${info(`${d} ${altro || ''}`, `Che cosa misura: ${n}`)}</h2><strong>${valore}</strong>
    <div class="grafico">${grafico}<p>${nota}</p></div></li>`;
  return `<div class="pagina"><div class="testata"><h1>Andamento ${info(`Si legge per gruppo e non valuta le persone. Numeri di esempio, da ${mese(-3)} a ${mese(-1)}: le firme di questa demo non li cambiano. Gli obiettivi si fissano al terzo mese, dopo la misura di partenza.`, 'Come si leggono i numeri')}</h1>
    <p>Misuriamo il valore, non quante volte si usa l’AI. Numeri di esempio.</p></div>
    <ul class="indicatori">
      ${riga('Copertura', 'Documenti con due firme, fra quelli per decidere fatti con l’AI.', `<div class="segnini" role="img" aria-label="${firmati} con due firme, ${senza} senza, ${corso} in corso">${segni(firmati, 'due')}${segni(senza, 'senza')}${segni(corso, 'corso')}</div>`,
        `${Math.round(firmati / (firmati + senza) * 100)}%`, `<span class="due">${firmati} con due firme</span> <span class="senza">${senza} usciti senza</span> <span class="corso">${corso} in corso</span>`, 'Quelli in corso non contano ancora. Se un documento esce senza, si cerca il motivo, non il colpevole.')}
      ${riga('Qualità dopo la firma', 'Documenti firmati senza errori scoperti dopo.', `<div class="segnini" role="img" aria-label="${firmati - errori} senza errori, ${errori} con un errore">${segni(firmati - errori, 'due')}${segni(errori, 'errore')}</div>`,
        `${Math.round((firmati - errori) / firmati * 100)}%`, `<span class="errore">${errori} errore</span>`, 'L’errore: una data sbagliata in una relazione. Lo ha segnalato il cliente.')}
      ${riga('Tempo netto', 'Ore risparmiate meno ore di controllo, per documento.', `<div class="barra" role="img" aria-label="${tempo(t.risparmio)} risparmiate, meno ${tempo(t.controllo)} di controllo"><i class="netto" style="flex:${t.risparmio - t.controllo}"></i><i class="costo" style="flex:${t.controllo}"></i></div>`,
        tempo(t.risparmio - t.controllo), `${tempo(t.risparmio)} risparmiate, meno ${tempo(t.controllo)} di controllo`, `Cronometrato su ${t.campione} documenti, qui di esempio.`)}
      ${riga('Beneficio percepito', 'Tre domande, da 1 a 5, senza nome.', `<dl class="scale">${beneficio.voci.map(([n, v]) => `<dt>${n}</dt><dd><i style="left:${(v - 1) / 4 * 100}%"></i></dd><dd>${decimale(v)}</dd>`).join('')}</dl>`,
        `${decimale(media)} su 5`, `Il carico è il punto debole`, `${beneficio.risposte} risposte.`)}
    </ul>
    <section class="carta uso"><h2>Dove si usa il metodo ${info('Serve a capire dove aiutare. I piloti partono uno per volta. Si vede il gruppo, mai la persona: sotto le cinque persone il dato non si mostra.')}</h2>
      <div class="mappa" role="table" aria-label="Quanto si usa il metodo, per area e gruppo">
        <div role="row"><span role="columnheader"></span>${GRUPPI.map(g => `<b role="columnheader">${g}</b>`).join('')}</div>
        ${USO.map(([area, pilota, v]) => `<div role="row"><b role="rowheader">${area}<em>${pilota}</em></b>${v.map((n, i) => `<span role="cell"><small>${GRUPPI[i]}</small>${quota(n)}${LIVELLI[n]}</span>`).join('')}</div>`).join('')}
      </div></section>
    ${S.io === 'elena' ? decisioni() : ''}</div>`;
}

/* ---------- impostazioni: si decidono una volta, per questo poi bastano tre tocchi ---------- */
function impostazioni() {
  const su = p => [['Settori', p.settori.map(s => SETTORI[s])], ['Lavori', Object.entries(p.lavori).filter(x => x[1] > 1).map(x => TIPI[x[0]].tutti.replace('tutte le ', ''))]].filter(x => x[1].length).map(x => `${x[0]}: ${elenca(x[1])}.`).join(' ');
  const persona = ([k, p]) => { const firma = Object.keys(p.lavori).length;
    return `<li><span class="cosa"><b>${p.n}</b><small>${p.r}</small></span><span>${su(p) || p.fa}</span>${firma && k !== S.io && S.io !== 'elena' ? `<span class="stato">${S.assenti[k] ? 'Assente' : 'Può firmare'}</span>` : firma ? `<label class="interruttore"><input type="checkbox" data-c="assente" data-k="${k}"${S.assenti[k] ? '' : ' checked'}><i></i>${k === S.io ? 'Posso firmare' : 'Può firmare'}</label>` : ''}</li>`; };
  const parte = (t, corpo, aperta) => piega(t, corpo, aperta);
  return `<div class="pagina"><div class="testata"><h1>Impostazioni</h1><p>Si decidono una volta, all’inizio.</p></div>
    <div class="carta voci-aperte">
      ${parte('Chi può fare da Garante', `<p>Conta la competenza sul singolo lavoro, non l’età. Ogni Garante ha un supplente, scelto prima di partire: è il secondo più adatto a quel lavoro.</p>
        <ul class="gente">${Object.entries(PERSONE).map(persona).join('')}</ul>`, true)}
      ${parte('Quante firme servono', `<p>La domanda è una sola: il cliente lo userà per decidere?</p>
        <dl class="semaforo"><dt class="verde">Verde</dt><dd>No. Appunti, mail e bozze interne: nessuna firma.</dd>
        <dt class="giallo">Giallo</dt><dd>Sì. Liste di mercati, proposte, relazioni, opportunità: due firme. Se si nomina un cliente, nel dubbio è giallo.</dd>
        <dt class="rosso">Rosso</dt><dd>L’AI si ferma: dati riservati che non si possono togliere, decisioni su persone e clienti.</dd></dl>`)}
      ${parte('Tempo per firmare', `<p>${giorniFirma() > 1 ? 'Due giorni lavorativi' : 'Un giorno lavorativo'}, poi il documento passa al supplente o alla direzione. È un esempio: il tempo giusto lo decide l’azienda.</p>`)}
      ${parte('Che cosa si toglie prima dell’AI', '<p>Email, telefoni e altri numeri lunghi, indirizzi, importi anche scritti a parole, IBAN, codici fiscali, date di nascita, targhe, nomi di persona. Qualcosa può sfuggire: rileggi sempre la richiesta.</p>')}
      ${parte('Strumenti e dati ammessi', '<dl class="semaforo"><dt>Sì</dt><dd>L’assistente AI dell’azienda, dati pubblici, dati resi anonimi.</dd><dt>No</dt><dd>Account personali, contratti, nomi veri dei clienti: qui hanno un nome in codice.</dd></dl>')}
      ${parte('Questa demo', '<p>Tutto resta in questo browser. Non inserire dati veri.</p><button class="btn sec" data-a="azzera">Riporta la demo all’inizio</button>')}
    </div></div>`;
}

/* ==================== cerca, da qualsiasi pagina ==================== */
function trova(q) {
  const t = q.trim().toLowerCase(), si = (...v) => !t || v.join(' ').toLowerCase().includes(t), r = leggi(q), v = [];
  if (t && puoChiedere() && r.tipo && r.cl && !r.rosso) v.push(['Prepara', `<button class="esito-cerca" data-a="daCerca"><b>${TIPI[r.tipo].n} per ${CLIENTI[r.cl].n}</b><small>${TIPI[r.tipo].interno ? 'Uso interno' : 'Due firme'}</small></button>`]);
  const lista = (nomeGruppo, voci) => { if (voci.length) v.push([nomeGruppo, voci.join('')]); };
  lista('Lavori', S.lavori.filter(l => si(titolo(l), l.id, nome(l.p), l.g ? nome(l.g) : '', documento(l).titolo)).slice(0, 5).map(l => `<a class="esito-cerca" href="#/lavori/${l.id}"><b>${titolo(l)}</b><small>${STATI[l.st]}, ${l.id}</small></a>`));
  lista('Clienti', Object.entries(CLIENTI).filter(([, c]) => t && si(c.n, c.fa)).map(([k, c]) => `<a class="esito-cerca" href="#/clienti/${k}"><b>${c.n}</b><small>${c.fa}</small></a>`));
  lista('Regole comuni', S.regole.filter(x => t && inUso(x) && si(x.t, nome(x.da), ambito(x))).slice(0, 4).map(x => `<a class="esito-cerca" href="#/regole"><b>${h(x.t)}</b><small>${nome(x.da)}, ${h(ambito(x))}</small></a>`));
  lista('Vai a', [...MENU, ['officina', 'Officina'], ['come', 'Impostazioni']].filter(m => t && si(m[1])).map(m => `<a class="esito-cerca" href="#/${m[0]}"><b>${m[1]}</b></a>`));
  return v.length ? v.map(([g, x]) => `<h3>${g}</h3>${x}`).join('') : `<p class="vuoto">Nessun risultato per «${h(q)}».</p>`;
}
function finestra(classe, html) {
  const f = $('#finestra'); f.className = classe; f.innerHTML = html;
  if (!f.open) f.showModal();
}
const chiudiFinestra = () => { const f = $('#finestra'); if (f.open) f.close(); };
const apriCerca = () => { finestra('cerca', `<label class="trova">${icona('cerca')}<span class="sr">Cerca</span><input id="cerca" type="search" placeholder="Cerca un lavoro, un cliente, una regola" autocomplete="off"></label>
  <div id="trovati">${trova('')}</div>`); $('#cerca').focus(); };
const apriPersone = () => finestra('persone', `<h2>Guarda l’app come</h2>${Object.entries(PERSONE).map(([k, p]) => `<button data-a="chi" data-v="${k}"${k === S.io ? ' aria-current="true"' : ''}><span class="tondo">${p.n[0]}</span><span><b>${p.n}</b><small>${p.r}</small></span>${numero(k)}</button>`).join('')}<div class="fila">${S.giro.chiuso ? '<button class="link" data-a="riapriGiro">Riapri la guida</button>' : ''}<a class="link" href="#/come">Impostazioni</a></div>`);

/* ==================== la demo: chi sta guardando e il giro guidato ==================== */
const numero = k => { const n = k === 'luca' ? S.regole.filter(r => r.stato === 'attesa').length : daFare(k).length; return n ? `<span class="num" aria-label="${quanti(n, 'cosa da fare', 'cose da fare')}">${n}</span>` : ''; };
/* Ogni passo: chi sei, che cosa fare, chi lo fa, dove, il pulsante che ti porta lì e il punto da mettere in luce. */
const PASSI = 6;
function passoGiro() {
  const g = S.giro, l = g.lavoro && lavoro(g.lavoro);
  if (g.chiuso || (g.passo && !l)) return null;
  /* Se il documento torna al Pilota o passa a un altro Garante, la guida dice a chi tocca adesso. */
  if (g.passo > 0 && g.passo < 4) g.passo = l.st === 'bozza' ? 1 : S.io === l.g ? 3 : 2;
  const doc = `#/lavori/${l?.id}`, G = l?.g ? nome(l.g) : '', P = l ? nome(l.p) : '', nata = l && S.regole.find(r => r.nata === l.id && r.stato === 'attesa');
  return [
    ['Un minuto per capire il metodo', 'Sei passi, dalla richiesta alla regola comune', 'anna', '', 'Comincia la demo', '[data-a=comincia]'],
    [`Sei ${P}, il Pilota`, 'L’AI ha scritto la bozza. Rileggila e firma', l?.p, doc, 'Vai alla bozza', '[data-a=firmaP]'],
    [`${P} ha firmato`, `Ora tocca a ${G}, il Garante`, l?.g, doc, `Passa a ${G}`, ''],
    [`Sei ${G}, il Garante`, 'Decidi sul punto dubbio: la scelta è la tua firma', l?.g, doc, 'Vai al documento', '.scelte'],
    ['Due firme: può partire', 'Guarda che cosa riceve il cliente', null, `#/cliente/${l?.id}`, 'Apri la pagina', ''],
    nata ? S.io === 'luca' ? ['Sei Luca, il Referente AI', `Segna le conferme: ${elenca(mancano(nata).map(nome))}`, 'luca', '#/officina', 'Vai in Officina', `[data-a=conferma][data-k="${nata.k}"][aria-pressed=false]`]
      : ['La correzione può valere per tutti', 'In Officina la confermano gli altri Garanti', 'luca', '#/officina', 'Passa a Luca', ''] : null,
    ['La regola è in vigore', 'Chiedi una lista per un altro cliente e guarda la bozza', 'anna', '#/oggi', 'Torna da Anna', '.campo .btn'],
    [`L’esperienza di ${G} è già nella bozza di Anna`, 'Fine della demo', null, null, '', '']
  ][g.passo];
}
const arrivato = p => (p[3] === indirizzo() || (S.io === 'luca' && p[2] === 'luca' && dove()[0] === 'oggi')) && (!p[2] || p[2] === S.io);
function guida() {
  const p = S.visto && dove()[0] !== 'inizio' && passoGiro(); if (!p) return '';
  const n = S.giro.passo, fine = n > PASSI;
  return `<div class="giro${n ? '' : ' invita'}" role="region" aria-label="Demo guidata"><ol class="tappe" aria-label="${fine ? 'Demo finita' : n ? `Passo ${n} di ${PASSI}` : 'Demo non cominciata'}">${Array.from({ length: PASSI }, (_, i) => `<li class="${i + 1 < n ? 'fatta' : i + 1 === n ? 'ora' : ''}"></li>`).join('')}</ol>
    <p>${n && !fine ? `<span class="passo">${n} di ${PASSI}</span>` : ''}<b>${p[0]}.</b> <span class="lungo">${p[1]}.</span></p>
    ${fine || !n ? `<button class="btn piccolo" data-a="comincia">${fine ? 'Ricomincia' : p[4]}</button>` : arrivato(p) ? '' : `<button class="btn piccolo" data-a="vai">${p[4]}</button>`}<button class="muto" data-a="chiudiGiro" aria-label="Chiudi la guida">${icona('chiudi', 16)}</button></div>`;
}
/* Il pulsante da premere si riconosce da solo: un contorno, sempre uno per volta. */
function illumina() {
  const p = S.visto && dove()[0] !== 'inizio' && passoGiro(); document.querySelectorAll('.bersaglio').forEach(x => x.classList.remove('bersaglio'));
  if (p && p[5] && S.giro.passo && arrivato(p) && !apri) $(p[5])?.classList.add('bersaglio');
}
const ruolo = k => k === 'luca' ? 'Referente AI' : k === 'elena' ? 'Direzione' : k === 'anna' ? 'Pilota' : 'Garante';

const MENU = [['oggi', 'Oggi'], ['lavori', 'Lavori'], ['clienti', 'Clienti'], ['regole', 'Regole'], ['andamento', 'Andamento']];
const PAGINE = { oggi, lavori, clienti, regole, officina, andamento, inizio, cliente: paginaCliente, come: impostazioni };
/* Dentro un’altra pagina, per esempio le slide aperte da file, il browser può vietare di cambiare indirizzo: allora lo si tiene qui. */
const DENTRO = location.protocol === 'blob:';
let interno = '';
const indirizzo = () => DENTRO ? interno : location.hash;
const dove = () => { const [p, id] = indirizzo().replace(/^#\/?/, '').split('/'); return [PAGINE[p] ? p : 'oggi', id]; };

let mostrata = null, attesaAvviso, arrivo = 0;
function disegna() {
  for (const l of S.lavori) if (l.st === 'garante' && l.scade < Date.now()) passaSupplente(l, true);
  const [p, id] = dove(), attiva = { cliente: 'lavori', officina: 'regole' }[p] || p, nuovaPagina = mostrata !== indirizzo();
  if (nuovaPagina) { apri = valida = null; if (appena && appena.id !== id) appena = null; $('#avviso').classList.remove('su'); }
  if (p === 'cliente' && S.giro.passo === 4 && S.giro.lavoro === id) S.giro.passo = S.regole.some(r => r.nata === id && r.stato === 'attesa') ? 5 : 8;
  const fuoco = document.activeElement?.closest?.('[data-a]')?.dataset;
  const voci = icone => MENU.map(([k, t]) => `<a href="#/${k}"${k === attiva ? ' aria-current="page"' : ''}>${icone ? icona(k, 22) : ''}<span>${t}</span></a>`).join('');
  const appenaArrivato = Date.now() - arrivo < 700;
  document.body.className = id && p === 'cliente' ? 'pag-documento pag-cliente' : id && p === 'lavori' ? 'pag-documento' : p === 'inizio' || (p === 'oggi' && !S.visto) ? 'pag-inizio' : `pag-${p}`;
  document.body.classList.toggle('arrivo', appenaArrivato);
  $('#demo').innerHTML = guida();
  $('#testa').innerHTML = `<div>${id && p === 'lavori' ? `<a class="indietro" href="#/lavori">${icona('indietro')} Lavori</a>` : ''}<a class="logo" href="#/inizio" title="Torna all’inizio">${sigillo(42, true, true, 30)}<span>Doppia Firma</span></a><nav aria-label="Sezioni">${voci()}</nav>
    <button class="muto apri-cerca" data-a="cerca" aria-label="Cerca" title="Cerca (tasto /)">${icona('cerca')}</button><button class="chi-stretto" data-a="persone" aria-haspopup="dialog" title="Guarda l’app come un’altra persona"><span class="tondo">${nome(S.io)[0]}</span><span><b>${nome(S.io)}</b><small>${ruolo(S.io)}</small></span>${icona('giu', 16)}</button></div>`;
  $('#main').innerHTML = PAGINE[p](id);
  $('#basso').innerHTML = voci(true);
  document.title = `${id && lavoro(id) ? titolo(lavoro(id)) : p === 'come' ? 'Impostazioni' : p === 'officina' ? 'Officina' : MENU.find(m => m[0] === attiva)?.[1] || 'Doppia Firma'} · Doppia Firma`;
  if (appena && !appena.vista) { appena.vista = true; $('#firme')?.focus({ preventScroll: true }); }
  else if (nuovaPagina && mostrata !== null) { scrollTo(0, 0); $('#main').focus({ preventScroll: true }); }
  else if (fuoco) $(`[data-a="${fuoco.a}"]${fuoco.v ? `[data-v="${CSS.escape(fuoco.v)}"]` : ''}${fuoco.k ? `[data-k="${CSS.escape(fuoco.k)}"]` : ''}`)?.focus({ preventScroll: true });
  if (p === 'lavori' && id) { accosta(); inVista(); }
  mostrata = indirizzo(); illumina();
}
/* Le note a margine non spostano mai il testo. Se due si toccano, la seconda scende quanto basta. */
function accosta() {
  const t = $('.tavola'); if (!t || larghezza() < 1120) return;
  let fondo = -1e4;
  for (const n of t.querySelectorAll(':scope>.margine.g')) {
    const r = n.firstElementChild.getBoundingClientRect(), giu = Math.max(0, fondo + 16 - r.top);
    if (giu) n.style.translate = `0 ${giu}px`;
    fondo = n.lastElementChild.getBoundingClientRect().bottom;
  }
  t.style.minHeight = `${Math.ceil(fondo - t.getBoundingClientRect().top + 40)}px`;
}
/* Sul foglio largo il punto di cui si decide resta in vista, sopra la riga delle firme. */
function inVista() {
  const r = $('.punto :is(tr.dubbio, tr.via, p)'), f = $('.firme');
  if (!r || !f || larghezza() < 1120) return;
  const { top, bottom } = r.getBoundingClientRect(), giu = bottom + 18 - f.getBoundingClientRect().top, manca = giu > 0 ? giu : Math.min(0, top - 240);
  if (manca && Math.abs(manca) < innerHeight * .8) scrollBy({ top: manca, behavior: appena && !calmo() ? 'smooth' : 'auto' });
}
function avvisa(testo, annulla) {
  const a = $('#avviso');
  a.innerHTML = `<span>${testo}</span>${annulla ? '<button data-a="annulla">Annulla</button>' : ''}`;
  a.classList.add('su'); clearTimeout(attesaAvviso);
  attesaAvviso = setTimeout(() => a.classList.remove('su'), annulla ? 9000 : 3500);
}
/* Copia negli appunti; dove il browser non lo permette, per esempio aprendo il file dal disco, usa la via vecchia. */
function copia(testo, detto) {
  const vecchia = () => { const t = document.createElement('textarea'); t.value = testo; t.setAttribute('aria-hidden', 'true'); document.body.append(t); t.select(); const ok = document.execCommand('copy'); t.remove(); avvisa(ok ? detto : 'Il browser non permette di copiare'); };
  if (navigator.clipboard) navigator.clipboard.writeText(testo).then(() => avvisa(detto), vecchia); else vecchia();
  return false;
}
const vai = hash => {
  if (hash === indirizzo()) return;
  if (!DENTRO) location.hash = hash; else { interno = hash; setTimeout(() => dispatchEvent(new Event('hashchange'))); }
};

/* ==================== azioni ==================== */
let prima = null;     /* lo stato prima dell’ultima azione, per «Annulla» */
const ricorda = () => { prima = JSON.stringify(S); };
const prepara = x => { const l = crea(x); apri = null; vai(`#/lavori/${l.id}`); };
const letto = () => leggi($('#q')?.value || '');
const leggiCampo = () => { const r = letto(); $('#lettura').innerHTML = lettura(r); $('#idea').hidden = !(r.tipo && r.cl && !r.rosso && !TIPI[r.tipo].interno); };
const idea = () => togliDati($('[name=idea]')?.value.trim() || '').pulito;

function pubblica(r) { Object.assign(r, { stato: 'vale', rev: 3 }); valida = r.k; if (S.giro.passo === 5) S.giro.passo = 6; }
/* Una correzione ancora aperta si salva prima di firmare: il testo firmato è quello che si vede. */
function salvaAperta() {
  const l = lavoro(dove()[1]), chiesto = $('[data-f=richiesta]'), f = $('.corr[data-k]'); if (!l) return;
  if (chiesto) { const { pulito, tolti } = togliDati(chiesto.elements.chiesto.value.trim()); if (pulito) { l.chiesto = pulito; for (const k in tolti) l.tolti[k] = (l.tolti[k] || 0) + tolti[k]; } apri = null; }
  if (!f) return;
  const v = Object.fromEntries(new FormData(f)), testo = Object.keys(v).filter(k => /^c\d$/.test(k)).map(k => v[k].trim());
  if (testo.every(Boolean)) l.mod[f.dataset.k] = { testo, da: S.io, perche: (v.perche || '').trim() };
  apri = null;
}

const AZIONI = {
  comincia() { S = nuovo(); S.io = 'anna'; prepara(PRONTI[0]); },
  info(d, b) {
    const s = b?.parentElement; if (!s) return false;
    const su = !s.classList.contains('su');
    document.querySelectorAll('.info.su').forEach(x => x.classList.remove('su')); s.classList.toggle('su', su); colloca(s); return false;
  },
  riapriGiro() { S.giro.chiuso = false; chiudiFinestra(); },
  salta() { S.visto = true; vai('#/oggi'); },
  pronto(d) { prepara(PRONTI[d.v]); },
  occasione(d) { prepara({ tipo: 'opportunita', cl: d.v }); },
  subito(d) { prepara({ tipo: d.v, cl: d.cl }); },
  conCliente(d) { const r = letto(); prepara({ tipo: r.tipo, cl: d.v, chiesto: r.pulito, tolti: r.tolti, entro: r.entro, idea: '' }); },
  conTipo(d) { const r = letto(); prepara({ tipo: d.v, cl: r.cl, chiesto: r.pulito, tolti: r.tolti, entro: r.entro, idea: '' }); },
  /* La scelta si aggiunge davanti: quello che avevi scritto resta. */
  completa(d) { const q = $('#q'), t = q.value.trim(); q.value = t ? `${d.v}: ${t}` : `${d.v} per `; q.focus(); leggiCampo(); return false; },
  daCerca() { const r = leggi($('#cerca').value); chiudiFinestra(); prepara({ tipo: r.tipo, cl: r.cl, chiesto: r.pulito, tolti: r.tolti, entro: r.entro, idea: '' }); },
  apriLavoro(d) { vai(`#/lavori/${d.v}`); },

  apri(d) { apri = { k: d.k }; },
  chiudi() { apri = null; },
  mostra() { $('.punto :is(tr.dubbio, tr.via, p)')?.scrollIntoView({ block: 'center', behavior: calmo() ? 'auto' : 'smooth' }); return false; },
  rimanda() { apri = { rimanda: true }; },
  cambiaRichiesta() { apri = { richiesta: true }; },
  butta(d) {
    ricorda(); S.lavori = S.lavori.filter(l => l.id !== d.id); if (S.giro.lavoro === d.id) S.giro = { passo: 0, lavoro: null };
    vai('#/oggi'); setTimeout(() => avvisa('Bozza buttata', true));
  },
  togliPezzo(d) { const l = lavoro(dove()[1]); l.mod[d.k] = { via: true, da: S.io, perche: $('[name=perche]')?.value.trim() || '' }; apri = null; },
  firmaP(d) {
    const l = lavoro(d.id); ricorda(); salvaAperta();
    if (firmaPilota(l)) appena = { id: l.id, chi: 'p' };
  },
  firmaG(d) {
    if (Date.now() - arrivo < 700) return false;   /* un doppio clic su «Guarda come…» non deve firmare */
    const l = lavoro(d.id); ricorda(); salvaAperta();
    if (firmaGarante(l, d.v)) { apri = null; appena = { id: l.id, chi: 'g' }; }
  },
  motivo(d) { const m = $('#motivo'); m.value = d.v; m.focus(); return false; },
  passa(d) { const l = lavoro(d.id); ricorda(); passaSupplente(l); avvisa(`Passato a ${nome(l.g)}`, true); },
  tempo(d) { const l = lavoro(d.id); ricorda(); passaSupplente(l, true); avvisa(`Tempo scaduto: ora tocca ${ad(nome(l.g))}`, true); },
  annulla() { if (prima) { S = JSON.parse(prima); prima = null; } appena = valida = null; $('#avviso').classList.remove('su'); },

  chi(d) {
    S.io = d.v; S.visto = true; arrivo = Date.now(); chiudiFinestra(); $('#avviso').classList.remove('su'); if (appena) appena = null; apri = null;
    const [p, id] = dove(), l = id && lavoro(id);
    if (S.giro.passo === 2 && l?.g === S.io) S.giro.passo = 3;
    if (S.giro.passo === 4 && S.io === 'luca' && S.regole.some(r => r.nata === S.giro.lavoro && r.stato === 'attesa')) S.giro.passo = 5;
    /* Chi deve firmare il documento aperto resta lì. Gli altri tornano alla propria giornata. */
    if (p === 'lavori' && l && toccaA(l) === S.io) scrollTo(0, 0); else if (p !== 'andamento' && p !== 'come') vai('#/oggi');
  },
  persone() { apriPersone(); return false; },
  cerca() { apriCerca(); return false; },
  filtro(d) { vista.filtro = d.v; },
  copia(d) { return copia(testoPiano(lavoro(d.id)), 'Testo copiato'); },
  richiesta(d) { finestra('per-ai', `<h2>La richiesta per l’AI</h2>
    <p>Si incolla nell’assistente che usate già. Le regole comuni ci sono già dentro.</p><pre tabindex="0">${h(richiesta(lavoro(d.id)))}</pre><div class="fila"><button class="btn" data-a="copiaRichiesta" data-id="${d.id}">${icona('copia')} Copia</button><button class="link" data-a="chiudiFinestra">Chiudi</button></div>`); return false; },
  copiaRichiesta(d) { chiudiFinestra(); return copia(richiesta(lavoro(d.id)), 'Richiesta copiata'); },
  chiudiFinestra() { chiudiFinestra(); return false; },
  stampa() { print(); return false; },

  /* Le conferme valgono per l’ambito che si è visto: se cambia, si conferma di nuovo. */
  ambito(d) { const r = regola(d.k); r.amb = JSON.parse(d.v); r.si = []; },
  conferma(d) {
    ricorda(); const r = regola(d.k); r.si = r.si?.includes(d.v) ? r.si.filter(k => k !== d.v) : [...(r.si || []), d.v];
    if (S.io === 'luca' && !mancano(r).length) pubblica(r);
  },
  pubblica(d) { ricorda(); pubblica(regola(d.k)); },
  scarta(d) { ricorda(); S.regole = S.regole.filter(r => r.k !== d.k); avvisa('Resta solo in quel documento', true); },
  ancora(d) { ricorda(); Object.assign(regola(d.k), { stato: 'vale', rev: 3, contro: [] }); avvisa('Confermata per altri tre mesi', true); },
  ritira(d) { ricorda(); S.regole = S.regole.filter(r => r.k !== d.k); avvisa('Regola ritirata', true); },
  decidi(d) { ricorda(); S.decise[d.k] = d.v; avvisa('Deciso', true); },

  vai() { const p = passoGiro(); S.visto = true; if (p[2]) { S.io = p[2]; arrivo = Date.now(); if (S.giro.passo === 2) S.giro.passo = 3; } vai(p[3]); if (S.giro.passo === 6) setTimeout(() => { const q = $('#q'); if (q) { q.value = 'Lista di mercati per Vela'; $('[name=idea]').value = DOCUMENTI.mercati.vela.idea; leggiCampo(); $('.campo .btn').focus(); } }); },
  chiudiGiro() { S.giro.chiuso = true; },
  azzera() { S = nuovo(); vista = { filtro: 'tutti', q: '' }; vai('#/oggi'); }
};
addEventListener('click', e => {
  if (e.target.id === 'finestra') return chiudiFinestra();
  const b = e.target.closest('[data-a]');
  if (!e.target.closest('.info')) document.querySelectorAll('.info.su').forEach(x => x.classList.remove('su'));
  if (!b) { if (e.target.closest('#finestra a')) chiudiFinestra(); return; }
  if (b.dataset.a === 'apri' && !getSelection().isCollapsed) return;
  if (b.dataset.a === 'apriLavoro' && e.target.closest('a')) return;
  if (AZIONI[b.dataset.a](b.dataset, b) === false) return;
  salva(); disegna();
  if (b.dataset.a === 'apri') $('.corr input, .corr textarea')?.focus();
  if (b.dataset.a === 'rimanda') $('#motivo')?.focus();
  if (b.dataset.a === 'cambiaRichiesta') $('#chiesto')?.focus();
});
/* La nuvola della «i» resta dentro lo schermo. */
function colloca(s) {
  const n = s.querySelector('.nuvola'); n.style.left = ''; const q = n.getBoundingClientRect(), W = larghezza();
  n.classList.toggle('sopra', q.bottom > innerHeight - 8 && s.getBoundingClientRect().top > q.height + 20);
  n.style.left = `${-10 + (q.right > W - 12 ? W - 12 - q.right : q.left < 12 ? 12 - q.left : 0)}px`;
}
for (const t of ['pointerover', 'focusin']) addEventListener(t, e => { const s = e.target.closest?.('.info'); if (s) colloca(s); });
addEventListener('pointermove', e => { if (Date.now() - arrivo > 700) e.target.closest?.('.scelte')?.classList.add('viva'); });
addEventListener('submit', e => {
  const f = e.target, tipo = f.dataset.f; if (!tipo) return;
  e.preventDefault();
  if (tipo === 'chiedi') {
    const r = letto();
    if (/\?$/.test(r.testo) && !r.rosso && r.cl && giaFatto(r)) return vai(`#/lavori/${giaFatto(r).id}`);   /* «la proposta per Olmo è pronta?» */
    if (r.rosso || !r.tipo || !r.cl) { leggiCampo(); (r.testo && $('#lettura .chip') || $('#q')).focus(); return; }
    prepara({ tipo: r.tipo, cl: r.cl, chiesto: r.pulito, tolti: r.tolti, entro: r.entro, idea: idea() });
  }
  if (tipo === 'attesa') { const l = lavoro(f.dataset.id); l.attesa = f.elements.attesa.value.trim(); vai(`#/lavori/${l.id}`); }
  if (tipo === 'correggi' || tipo === 'richiesta') salvaAperta();
  if (tipo === 'rimanda') { const l = lavoro(f.dataset.id); ricorda(); rimanda(l, new FormData(f).get('motivo').trim()); apri = null; avvisa(`Rimandato ${ad(nome(l.p))}`, true); }
  salva(); disegna();
});
addEventListener('input', e => {
  if (e.target.id === 'q') leggiCampo();
  if (e.target.id === 'trova') { vista.q = e.target.value; $('#righe').innerHTML = righeLavori(); }
  if (e.target.id === 'cerca') $('#trovati').innerHTML = trova(e.target.value);
  /* Il perché di una regola, scritto da chi ha corretto: la prima frase è la regola, il resto è la ragione. */
  if (e.target.dataset.c === 'frase') {
    const { id, k } = e.target.dataset, [, t, perche] = e.target.value.trim().match(/^([^.!?]*[.!?]?)\s*([\s\S]*)$/);
    if (t) { Object.assign(regola(k), { t, perche }); lavoro(id).sua = { t, perche }; salva(); }
  }
});
addEventListener('change', e => {
  const d = e.target.dataset;
  if (e.target.id === 'consegna' && e.target.value) { lavoro(d.id).consegna = new Date(e.target.value + 'T18:00').getTime(); salva(); disegna(); }
  if (d.c === 'assente') {
    S.assenti[d.k] = !e.target.checked;
    const suoi = e.target.checked ? [] : S.lavori.filter(l => l.st === 'garante' && l.g === d.k && supplente(l));
    suoi.forEach(l => passaSupplente(l)); if (suoi.length) avvisa(`${quanti(suoi.length, 'documento passa', 'documenti passano')} al supplente`);
    salva(); disegna();
  }
});
addEventListener('keydown', e => {
  const scrive = /INPUT|TEXTAREA|SELECT/.test(e.target.tagName);
  if ((e.key === '/' && !scrive) || (e.key.toLowerCase() === 'k' && (e.metaKey || e.ctrlKey))) { e.preventDefault(); apriCerca(); }
  if (e.key === 'Escape') document.querySelectorAll('.info').forEach(x => { x.classList.remove('su'); if (x.contains(document.activeElement)) document.activeElement.blur(); });
  if (e.key === 'Escape' && apri) { apri = null; disegna(); }
  if (/Arrow(Down|Up)/.test(e.key) && e.target.closest('.cerca')) {
    const v = [$('#cerca'), ...document.querySelectorAll('.esito-cerca')], i = v.indexOf(document.activeElement) + (e.key === 'ArrowDown' ? 1 : -1);
    e.preventDefault(); v[(i + v.length) % v.length].focus();
  }
  if (e.key === 'Enter' && e.target.id === 'cerca') { e.preventDefault(); $('.esito-cerca')?.click(); }
});
addEventListener('hashchange', () => {
  if (indirizzo() === mostrata) return;
  if (dove()[0] !== 'inizio' && indirizzo().replace(/^#\/?/, '')) S.visto = true;   /* chi si muove da solo ha già visto la prima pagina */
  chiudiFinestra(); disegna(); salva();
});
if (DENTRO) addEventListener('click', e => { const a = e.target.closest('a[href^="#/"]'); if (a) { e.preventDefault(); vai(a.getAttribute('href')); } });
let largaPrima = larghezza();
addEventListener('resize', () => { if (larghezza() !== largaPrima && !apri) { largaPrima = larghezza(); disegna(); } });
/* Chi apre l’indirizzo dell’app parte sempre dalla pagina delle due firme. Chi ricarica a metà resta dov’è. */
if (!indirizzo().replace(/^#\/?/, '')) S.visto = false;
disegna();
