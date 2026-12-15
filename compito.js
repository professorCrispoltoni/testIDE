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

  titoloCompito: "Compito di Informatica — NumPy, funzioni e regressione (terza)",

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
      titolo: "Esercizio 1 — Array NumPy e grafici: la legge di Hooke (10 punti)",
      testoBrief: String.raw`
A) (2 punti) Con np.linspace crea l'array allungamento: 10 valori equidistanti da 0.01 a 0.10 (in metri). Stampalo.

B) (3 punti) Con la legge di Hooke F = k · x calcola l'array forza per la prima molla (k = 100 N/m) e l'array forza2 per una seconda molla (k = 60 N/m). Stampa i due array.

C) (2 punti) Stampa la forza massima e la forza media della prima molla.

D) (3 punti) Disegna le due molle nello stesso grafico (allungamento sull'asse x, forza sull'asse y): una con i punti, l'altra con una linea tratteggiata. Aggiungi titolo, nomi degli assi con le unità di misura, legenda e griglia.
`,
      templateCodice: String.raw`
# Esercizio 1 - Array NumPy e grafici
import numpy as np
import matplotlib.pyplot as plt

# A) Array degli allungamenti
allungamento = None


# B) Legge di Hooke per le due molle


# C) Massimo e media


# D) Grafico (termina con plt.show())
`,
    },

    {
      titolo: "Esercizio 2 — Funzioni e parabola (10 punti)",
      testoBrief: String.raw`
Lavora sulla parabola y = ax² + bx + c.

A) (2 punti) Scrivi la funzione parabola(x, a, b, c) che restituisce il valore di y.

B) (2 punti) Scrivi la funzione delta(a, b, c) che restituisce Δ = b² − 4ac.

C) (2 punti) Scrivi la funzione vertice(a, b, c) che restituisce le due coordinate del vertice. Per calcolare yv richiama la funzione parabola.

D) (2 punti) Scrivi la funzione quante_intersezioni(a, b, c) che, usando la funzione delta, restituisce 2, 1 o 0: il numero di intersezioni con l'asse x.

E) (2 punti) Prova le funzioni con a = 1, b = -4, c = 3 e stampa i risultati. Poi disegna la parabola per x tra -1 e 5, segnando il vertice con un punto rosso.
`,
      templateCodice: String.raw`
# Esercizio 2 - Funzioni e parabola
import numpy as np
import matplotlib.pyplot as plt

# A) Funzione parabola


# B) Funzione delta


# C) Funzione vertice


# D) Funzione quante_intersezioni


# E) Prove e grafico
a = 1
b = -4
c = 3
`,
    },

    {
      titolo: "Esercizio 3 — Regressione lineare: le tue funzioni e scikit-learn (10 punti)",
      testoBrief: String.raw`
Un bar ha registrato le ore di sole (x) e i gelati venduti, in decine (y). I dati sono già scritti nel codice.

A) (3 punti) Scrivi la funzione fit(x, y) che restituisce m e q con le formule dei minimi quadrati:

m = Σ (xᵢ − x̄)(yᵢ − ȳ) / Σ (xᵢ − x̄)²
q = ȳ − m · x̄

(x̄ e ȳ sono le medie di x e di y; Σ indica la somma su tutti i punti)

B) (1 punto) Scrivi la funzione predict(x, m, q) che restituisce i valori previsti.

C) (2 punti) Scrivi la funzione score(y, y_previsto) che restituisce R2:

R² = 1 − Σ (yᵢ − ŷᵢ)² / Σ (yᵢ − ȳ)²

(ŷᵢ sono i valori previsti)

D) (3 punti) Usa le tue funzioni e poi LinearRegression di scikit-learn (fit, predict, score). Stampa m, q, R² e la previsione per 7 ore di sole ottenuti nei due modi.

E) (1 punto) Disegna i dati e la retta. Scrivi in un commento se i due modi danno gli stessi risultati.
`,
      templateCodice: String.raw`
# Esercizio 3 - Regressione: funzioni scritte da te e scikit-learn
import numpy as np
import matplotlib.pyplot as plt
from sklearn.linear_model import LinearRegression

x = np.array([1, 2, 3, 4, 5, 6])
y = np.array([6, 7, 10, 11, 14, 15])

# A) Funzione fit


# B) Funzione predict


# C) Funzione score


# D) Le tue funzioni e scikit-learn a confronto


# E) Grafico e commento
`,
    },

  ],
};
