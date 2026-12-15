/* ============================================================
   COMPITO DI SQL — è l'UNICO file da modificare per preparare un compito.
   Per usarlo: salvalo con il nome  compito.js  nella stessa cartella di index.html.

   Come si compila:
   - I testi lunghi vanno scritti tra  String.raw`  e  `  (accento grave,
     tasto ALT+96 su Windows) e possono occupare più righe.
   - Dentro quei testi NON usare l'accento grave ( ` ) e la sequenza ${ .
   - Ogni esercizio è una scheda per lo studente e usa UNO dei database
     elencati sotto (campo  database: "id").
   - Per aggiungere un esercizio copia un blocco { ... }, compresa la virgola
     finale, e incollalo di seguito.
   - Per aggiungere un database: copia il file .db nella cartella db/ e
     aggiungi una riga in  database: [ ... ].
   ============================================================ */
window.COMPITO = {

  titoloCompito: "Compito di Informatica — Interrogazioni SQL (quinta)",

  // Password della dashboard docente (filtro soft: chi legge i file la vede)
  passwordDocente: "davinci2026",

  // Stringa a piacere: serve a riconoscere i file di consegna modificati a mano.
  saleSigillo: "dv-sigillo-2026",

  // Facoltativo: i nomi della classe (la dashboard indica chi non ha consegnato).
  elencoClasse: [],

  // Motore SQL (SQLite nel browser). Ogni "Esegui" parte da una copia pulita del database.
  motore: "sql",
  database: [
    { id: "cinema",   nome: "Cinema",   file: "db/cinema.db" },
    { id: "officina", nome: "Officina", file: "db/officina.db" },
  ],

  // Facoltativo: secondi massimi per ogni esecuzione (predefinito 10)
  // limiteSecondi: 10,

  esercizi: [

    {
      titolo: "Esercizio 1 — Interrogazioni semplici su Cinema (10 punti)",
      database: "cinema",
      testoBrief: String.raw`
Usa il database Cinema (lo schema è qui sotto). Scrivi una query per ogni punto, terminata da ;

A) (2 punti) Titolo e anno di produzione dei film di genere Fantascienza, dal più recente al più vecchio.

B) (2 punti) Nome e anno di nascita degli attori di nazionalità Americana nati dopo il 1950.

C) (3 punti) Titolo, regista e durata dei film diretti da S. Spielberg oppure da R. Scott con durata superiore a 120 minuti.

D) (3 punti) Per ogni genere, il numero di film e la durata media. Mostra solo i generi con almeno 3 film.
`,
      templateCodice: String.raw`
-- Esercizio 1 - Interrogazioni semplici su Cinema

-- A)


-- B)


-- C)


-- D)

`,
    },

    {
      titolo: "Esercizio 2 — Join e aggregazioni su Cinema (10 punti)",
      database: "cinema",
      testoBrief: String.raw`
Usa ancora il database Cinema.

A) (3 punti) Titolo del film, nome della sala, città e data di proiezione per tutte le proiezioni nelle sale di Pisa.

B) (3 punti) Per ogni film proiettato, il titolo e l'incasso totale, dal maggiore al minore. Mostra solo i primi 5.

C) (4 punti) Nome degli attori che hanno recitato in almeno un film di fantascienza, senza ripetizioni, con accanto il numero di film di fantascienza in cui hanno recitato.
`,
      templateCodice: String.raw`
-- Esercizio 2 - Join e aggregazioni su Cinema

-- A)


-- B)


-- C)

`,
    },

    {
      titolo: "Esercizio 3 — Officina: join e dati mancanti (10 punti)",
      database: "officina",
      testoBrief: String.raw`
Ora usa il database Officina.

A) (3 punti) Targa, marca e modello di ogni auto, con nome e cognome del proprietario.

B) (3 punti) Targa delle auto prese in carico ma non ancora consegnate (data di consegna effettiva mancante), con il nome dell'officina e la data prevista di consegna.

C) (4 punti) Per ogni meccanico, nome, cognome e numero di riparazioni effettuate con la durata totale in minuti. Includi anche i meccanici senza riparazioni.
`,
      templateCodice: String.raw`
-- Esercizio 3 - Officina

-- A)


-- B)


-- C)

`,
    },

  ],
};
