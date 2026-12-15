# Modalità SQL dell'editor compito

Stesso sito, stessa consegna sigillata `.json`, stessa dashboard e stesso report PDF del Python.
Cambia solo il motore: invece di Python gira **SQLite nel browser** (sql.js, circa 1 MB).

## Cosa aggiungere al repo
- `index.html` (sostituisce quello vecchio: funziona sia per Python sia per SQL)
- cartella `sqljs/` (il motore SQLite)
- cartella `db/` (i database: `cinema.db`, `officina.db`)
- `compito_sql.js`: esempio di compito. Per usarlo va rinominato **`compito.js`**.

Per tornare a un compito di Python basta rimettere un `compito.js` con `motore: "pyodide"` o `"skulpt"`.

## Come si scrive un compito SQL (`compito.js`)
```js
motore: "sql",
database: [
  { id: "cinema",   nome: "Cinema",   file: "db/cinema.db" },
  { id: "officina", nome: "Officina", file: "db/officina.db" },
],
esercizi: [
  { titolo: "...", database: "cinema", testoBrief: String.raw`...`, templateCodice: String.raw`-- scrivi qui` },
],
```
- Ogni esercizio usa **un** database (campo `database`). Se ce n'è uno solo il campo si può omettere.
- Per aggiungere un database: copia il file `.db` (SQLite) in `db/` e aggiungi una riga in `database`.
- `limiteSecondi` (facoltativo, predefinito 10): tempo massimo per ogni esecuzione.
- **Le soluzioni non vanno nel file** (e il sito non le usa): gli studenti possono leggere `compito.js`.

## Cosa vede lo studente
- A sinistra: testo dell'esercizio e **schema del database** (tabelle, colonne, tipi, PK e FK) con il pulsante «Anteprima dati».
- Al centro: la query, con colori. Si esegue con **Esegui** o **Ctrl+Invio**.
- A destra: una tabella per ogni `SELECT` (massimo 100 righe mostrate, con il totale), il numero di righe modificate per `INSERT/UPDATE/DELETE`, e gli errori in italiano (con il messaggio originale tra parentesi).
- Si possono scrivere più query nella stessa scheda, separate da `;`: vengono eseguite in ordine. Se una dà errore, i risultati delle precedenti restano visibili.

## Come funziona (cose da sapere)
- **Ogni «Esegui» parte da una copia pulita del database**: un `DELETE` o un `DROP` non rovina nulla e non resta tra un'esecuzione e l'altra. Se un esercizio richiede più passaggi (per esempio `CREATE TABLE` e poi `INSERT`), vanno scritti tutti nella stessa scheda ed eseguiti insieme.
- Le chiavi esterne sono **attive**: un `INSERT` o un `DELETE` che le viola dà errore.
- Il dialetto è **SQLite**: per esempio `AUTOINCREMENT` (non `AUTO_INCREMENT`), `RIGHT` e `FULL JOIN` sono supportati (SQLite 3.54), le funzioni di data sono diverse da MySQL.
- Alla consegna ogni scheda viene rieseguita e **tabelle e testo dei risultati finiscono nel file sigillato**; nella dashboard vedi query e risultato affiancati e il PDF ha una pagina per studente.
- Funziona solo a pagina pubblicata (GitHub Pages), non aprendo `index.html` dal disco.
