/* COMPITO — programmazione a oggetti (quarta): partita di basket, esercizio unico. */
window.COMPITO = {

  titoloCompito: "Compito di Informatica — Programmazione a oggetti (quarta)",

  // Password della dashboard docente (filtro soft: chi legge i file la vede)
  passwordDocente: "davinci2026",

  // Stringa a piacere: serve a riconoscere i file di consegna modificati a mano.
  saleSigillo: "dv-sigillo-2026",

  // Facoltativo: i nomi della classe (la dashboard indica chi non ha consegnato).
  elencoClasse: [],

  esercizi: [

    {
      titolo: "Partita di basket — programmazione a oggetti (20 punti)",
      testoBrief: String.raw`
Simula una partita di basket con la programmazione a oggetti. Scrivi le classi seguendo i punti. Le statistiche sono casuali: i numeri cambiano a ogni esecuzione.

PARTE A — La classe Giocatore (5 punti)

A1) (2 punti) Costruttore __init__(self, nome, ruolo): crea gli attributi nome e ruolo (dai parametri) e punti, rimbalzi, assist (tutti a 0).

A2) (2 punti) Metodo visualizza(self) che stampa una riga come questa:
Marco (Playmaker) : 5 punti, 2 rimbalzi, 4 assist

A3) (1 punto) Metodo azione(self) che per ora contiene solo pass: sarà ridefinito dalle classi dei ruoli.

PARTE B — Le classi dei ruoli (6 punti)

La classe Ala è già scritta: usala come modello. Ogni ruolo ha un costruttore con il solo parametro nome, che richiama super().__init__ passando il ruolo, e un metodo azione che assegna le statistiche con random.randint(minimo, massimo).

B1) (2 punti) Playmaker (ruolo "Playmaker"): punti da 0 a 8, rimbalzi da 0 a 3, assist da 2 a 8.

B2) (2 punti) Guardia (ruolo "Guardia"): punti da 2 a 12, rimbalzi da 0 a 4, assist da 0 a 4.

B3) (2 punti) Centro (ruolo "Centro"): punti da 0 a 8, rimbalzi da 3 a 10, assist da 0 a 2.

PARTE C — La classe Squadra (9 punti)

C1) (2 punti) Costruttore __init__(self, nome): salva il nome e crea la lista giocatori con cinque oggetti: Playmaker Marco, Guardia Luca, Ala Paolo, Ala Andrea, Centro Davide.

C2) (2 punti) Metodo gioca_quarto(self, numero): stampa "Quarto", il numero e "in corso..." e chiama azione() su ogni giocatore.

C3) (1 punto) Metodo visualizza_statistiche(self): stampa il nome della squadra e poi chiama visualizza() su ogni giocatore.

C4) (2 punti) Metodo punti_totali(self): restituisce (con return) la somma dei punti di tutti i giocatori.

C5) (2 punti) Programma principale: crea una Squadra e, con un ciclo for, gioca 4 quarti. Dopo ogni quarto mostra le statistiche e stampa i punti della squadra nel quarto.

Nota: nel ciclo dei quarti, e in visualizza_statistiche, lo stesso metodo si comporta in modo diverso a seconda del ruolo. Scrivi in un commento come si chiama questa caratteristica.
`,
      templateCodice: String.raw`
# Compito - Partita di basket (programmazione a oggetti)
import random


# ===== PARTE A: classe Giocatore =====
class Giocatore:

    # A1) Costruttore __init__


    # A2) Metodo visualizza


    # A3) Metodo azione

    pass   # cancella questa riga quando hai scritto i metodi


# ===== PARTE B: classi dei ruoli =====
# Modello gia' pronto
class Ala(Giocatore):

    def __init__(self, nome):
        super().__init__(nome, "Ala")

    def azione(self):
        self.punti = random.randint(1, 9)
        self.rimbalzi = random.randint(1, 6)
        self.assist = random.randint(0, 3)


# B1) Classe Playmaker


# B2) Classe Guardia


# B3) Classe Centro


# ===== PARTE C: classe Squadra =====
# C1) Costruttore


# C2) Metodo gioca_quarto


# C3) Metodo visualizza_statistiche


# C4) Metodo punti_totali


# C5) Programma principale
`,
    },

  ],
};
