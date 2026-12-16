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
Simula una partita di basket con la programmazione a oggetti. Scrivi le classi seguendo i punti, nell'ordine. Le statistiche sono casuali: i numeri cambiano a ogni esecuzione. Nel codice di partenza trovi solo commenti che ti aiutano a organizzare il lavoro: il codice lo scrivi tu.

PARTE A — La classe Giocatore (4 punti)

A1) (2 punti) Costruttore __init__(self, nome, ruolo): crea gli attributi nome e ruolo (dai parametri) e punti, rimbalzi, assist (tutti a 0).

A2) (1 punto) Metodo visualizza(self) che stampa una riga come questa:
Marco (Playmaker) : 5 punti, 2 rimbalzi, 4 assist

A3) (1 punto) Metodo azione(self) che per ora contiene solo pass: sarà ridefinito dalle classi dei ruoli.

PARTE B — Le classi dei ruoli (8 punti)

Ogni ruolo è una classe che deriva da Giocatore. Ha un costruttore con il solo parametro nome, che richiama super().__init__ passando il ruolo, e un metodo azione che assegna le statistiche con random.randint(minimo, massimo).

B1) (2 punti) Playmaker (ruolo "Playmaker"): punti da 0 a 8, rimbalzi da 0 a 3, assist da 2 a 8.

B2) (2 punti) Guardia (ruolo "Guardia"): punti da 2 a 12, rimbalzi da 0 a 4, assist da 0 a 4.

B3) (2 punti) Ala (ruolo "Ala"): punti da 1 a 9, rimbalzi da 1 a 6, assist da 0 a 3.

B4) (2 punti) Centro (ruolo "Centro"): punti da 0 a 8, rimbalzi da 3 a 10, assist da 0 a 2.

PARTE C — La classe Squadra (8 punti)

C1) (2 punti) Costruttore __init__(self, nome): salva il nome e crea la lista giocatori con cinque oggetti: Playmaker Marco, Guardia Luca, Ala Paolo, Ala Andrea, Centro Davide.

C2) (2 punti) Metodo gioca_quarto(self, numero): stampa "Quarto", il numero e "in corso..." e chiama azione() su ogni giocatore.

C3) (1 punto) Metodo visualizza_statistiche(self): stampa il nome della squadra e poi chiama visualizza() su ogni giocatore.

C4) (1 punto) Metodo punti_totali(self): restituisce (con return) la somma dei punti di tutti i giocatori.

C5) (2 punti) Programma principale: crea una Squadra e, con un ciclo for, gioca 4 quarti. Dopo ogni quarto mostra le statistiche e stampa i punti della squadra nel quarto.

Nota: nel ciclo dei quarti, e in visualizza_statistiche, lo stesso metodo si comporta in modo diverso a seconda del ruolo. Scrivi in un commento come si chiama questa caratteristica.
`,
      templateCodice: String.raw`
# Compito - Partita di basket (programmazione a oggetti)
# Scrivi il codice sotto ai commenti. Ricorda l'indentazione dei metodi dentro le classi.

# Serve il modulo random: ricordati di importarlo qui

# ===== PARTE A: classe Giocatore =====
# Dichiara la classe Giocatore
#   - A1: il costruttore ha self, nome, ruolo. Attributi: nome, ruolo, punti, rimbalzi, assist
#   - A2: visualizza stampa nome, ruolo e le tre statistiche in una sola riga
#   - A3: azione contiene solo pass


# ===== PARTE B: classi dei ruoli =====
# Ogni classe deriva da Giocatore (il nome della classe madre va tra parentesi)
# Schema comune a tutti i ruoli:
#   - costruttore: riceve solo nome e chiama il costruttore della classe madre con super()
#     passando nome e il ruolo scritto come stringa
#   - azione: assegna a self.punti, self.rimbalzi, self.assist un numero casuale
#     nell'intervallo indicato dal testo

# B1) Playmaker


# B2) Guardia


# B3) Ala


# B4) Centro


# ===== PARTE C: classe Squadra =====
# Dichiara la classe Squadra
#   - C1: costruttore con nome; la lista giocatori contiene i 5 oggetti (non stringhe)
#   - C2: gioca_quarto stampa il messaggio, poi un ciclo for su self.giocatori chiama azione()
#   - C3: visualizza_statistiche stampa il nome, poi un ciclo for chiama visualizza()
#   - C4: punti_totali usa una variabile somma, la aggiorna nel ciclo e la restituisce con return


# C5) Programma principale (fuori da tutte le classi, senza rientro)
#   1. crea la squadra
#   2. ciclo for sui quarti da 1 a 4
#   3. in ogni giro: gioca il quarto, mostra le statistiche, stampa i punti della squadra


# Risposta alla domanda finale (come si chiama la caratteristica?):
`,
    },

  ],
};
