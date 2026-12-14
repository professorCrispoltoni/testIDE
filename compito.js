/* ============================================================
   COMPITO — è l'UNICO file da modificare per preparare un compito.
   index.html non va toccato.

   Come si compila:
   - I testi lunghi vanno scritti tra  String.raw`  e  `  (accento grave,
     tasto ALT+96 su Windows) e possono occupare più righe: vai a capo
     normalmente. Il codice Python si scrive così com'è, anche con \n dentro
     le stringhe, senza raddoppiare i backslash.
   - Dentro quei testi NON usare l'accento grave ( ` ) e la sequenza ${ .
   - Per aggiungere un esercizio copia un blocco { ... }, compreso la virgola
     finale, e incollalo di seguito. Ogni esercizio è una scheda per lo studente.
   - Dopo averlo salvato, ricarica il file sul sito: gli studenti lo vedono
     alla prossima apertura della pagina.
   ============================================================ */
window.COMPITO = {

  titoloCompito: "Compito di Informatica — Regressione lineare in Python (terza)",

  // Password della dashboard docente (filtro soft: chi legge i file la vede)
  passwordDocente: "davinci2026",

  // Stringa a piacere: serve a riconoscere i file di consegna modificati a mano.
  saleSigillo: "dv-sigillo-2026",

  // Facoltativo: i nomi della classe (la dashboard indica chi non ha consegnato).
  elencoClasse: [],

  // Servono NumPy, Matplotlib e scikit-learn: motore "pyodide".
  motore: "pyodide",
  pacchetti: ["numpy", "matplotlib", "scikit-learn"],

  esercizi: [

    {
      titolo: "Esercizio 1 — NumPy, funzioni e grafico (10 punti)",
      testoBrief: String.raw`
Un bar ha registrato per 6 giorni le ore di sole e il numero di gelati venduti (in decine):

ore di sole:     1, 2, 3, 4, 5, 6
gelati (decine): 6, 7, 10, 11, 14, 15

A) (2 punti) Crea l'array x con np.arange e l'array y con np.array. Stampali.

B) (3 punti) Scrivi la funzione retta(x, m, q) che restituisce m*x + q. Chiamala con m = 2 e q = 3 sull'array x, salva il risultato in y_prova e stampalo.

C) (2 punti) Calcola con NumPy le differenze tra y e y_prova e la media dei loro quadrati. Stampa il risultato.

D) (3 punti) Con matplotlib disegna i dati come punti e y_prova come linea, con titolo, nomi degli assi e legenda.
`,
      templateCodice: String.raw`
# Esercizio 1 - NumPy, funzioni e grafico
import numpy as np
import matplotlib.pyplot as plt

# A) Array dei dati
x = None
y = None


# B) Funzione retta e chiamata


# C) Media dei quadrati delle differenze


# D) Grafico (termina con plt.show())
`,
    },

    {
      titolo: "Esercizio 2 — Regressione: formula e scikit-learn (10 punti)",
      testoBrief: String.raw`
Usa gli stessi dati dell'esercizio 1 (sono già scritti nel codice).

A) (3 punti) Scrivi la funzione fit(x, y) che calcola e restituisce m e q con le formule dei minimi quadrati:

m = somma((x - media_x) * (y - media_y)) / somma((x - media_x)**2)
q = media_y - m * media_x

Chiamala e stampa m e q.

B) (3 punti) Addestra un modello LinearRegression di scikit-learn (ricorda la forma che deve avere x) e stampa m, q e R2. Coincidono con quelli del punto A?

C) (2 punti) Usa il modello per prevedere i gelati venduti con 7 ore di sole.

D) (2 punti) Disegna i dati e la retta di regressione. Scrivi in un commento se la previsione del punto C è affidabile come le altre e perché.
`,
      templateCodice: String.raw`
# Esercizio 2 - Regressione: formula e scikit-learn
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

x = np.array([1, 2, 3, 4, 5, 6])
y = np.array([6, 7, 10, 11, 14, 15])

# A) Funzione fit (metodo analitico)


# B) Modello di scikit-learn


# C) Previsione per 7 ore di sole


# D) Grafico e commento
`,
    },

    {
      titolo: "Esercizio 3 — Metodo iterativo: q fissa, m variabile (10 punti)",
      testoBrief: String.raw`
Stessi dati. Questa volta q è fissata a 4 e cerchiamo solo m, a piccoli passi.

A) (2 punti) Scrivi la funzione errore(m, q, x, y) che restituisce l'errore quadratico medio della retta.

B) (2 punti) Scrivi la funzione pendenza(m, q, x, y) con h = 0.001:

pendenza = (errore(m + h) - errore(m - h)) / (2 * h)

C) (4 punti) Partendo da m = 0, con passo = 0.01, usa un ciclo while per 50 epoche e aggiorna m:

m_nuovo = m - passo * pendenza

Stampa il valore finale di m e il suo errore.

D) (2 punti) Scrivi in un commento la differenza tra questo metodo e quello dell'esercizio 2 (formula).
`,
      templateCodice: String.raw`
# Esercizio 3 - Metodo iterativo
import numpy as np

x = np.array([1, 2, 3, 4, 5, 6])
y = np.array([6, 7, 10, 11, 14, 15])
q = 4

# A) Funzione errore


# B) Funzione pendenza


# C) Ciclo while
m = 0
passo = 0.01
epoca = 0


print("m finale:", m)

# D) Commento
`,
    },

  ],
};
