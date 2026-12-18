# Design

L'app risponde a una domanda: **quando devo spostare l'auto?** Tutto il resto serve a quella risposta.
I token stanno in `src/app.css`.

## Principi

- **Prima la risposta, poi i dati.** Il riquadro "prossima pulizia" (`CleaningHero`) viene prima di calendario, orari e mappa.
- **Il colore è uno stato, mai decorazione.** I toni `now`, `today`, `tomorrow`, `week` e `later` dicono quanto è vicina la pulizia. Il resto dell'interfaccia usa neutri caldi.
- **Il rosso giglio si usa poco.** Serve per l'azione primaria del foglio, per l'urgenza (adesso, oggi) e per la testata del foglietto del calendario. Selezioni e controlli sulla mappa usano l'inchiostro (`bg-text text-bg`).
- **Il viola fiorentino indica la selezione:** la via selezionata e il focus da tastiera.

## Firma

Il foglietto del calendario (giorno della settimana, numero, mese) è l'unico elemento in maiuscolo ed è la sola testata rossa a riposo.

## Regole

- Testo: font di sistema, pesi 400, 500 e 600. Niente etichette maiuscole spaziate (fa eccezione la firma). Numeri tabulari.
- Raggi: controlli 12 (`rounded-xl`), card 16 (`rounded-2xl`), fogli 22. Pillole solo per la barra di ricerca e i pulsanti mobili.
- Controlli sulla mappa: `glass` con un'ombra piccola e neutra.
- Testi brevi, senza punto esclamativo. Gli avvisi lunghi rimandano a `/info`.

## Da fare

- [ ] Frase-risposta in cima al foglio ("Sposta l'auto entro stasera", "Tranquillo fino a sabato 2 gennaio")
- [ ] Mappa scura: le giunture del contorno della via selezionata si vedono come dischi chiari
- [ ] Ridurre `font-semibold` (70 occorrenze): gerarchia con dimensione e colore
