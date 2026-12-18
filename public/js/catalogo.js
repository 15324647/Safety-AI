// =====================================================================
//  CATALOGO RISCHI — SAIF Safety AI in the Field (demo)
//  Fonte: "Scheda di raccolta contenuti safety" v13 (18/12/2026)
//
//  Questo è l'UNICO file da modificare quando cambiano i contenuti.
//  - I testi dei blocchi A, B, C, D, E compaiono nell'app (linguaggio da cantiere).
//  - Il blocco F (campo "ai") NON compare nell'app: serve solo all'AI.
//
//  RIFERIMENTI NORMATIVI: "testo" è la forma breve mostrata nell'app,
//  "esteso" è il riferimento completo che va solo nel report PDF.
//  Finché "verificato" è false, l'app mostra "Riferimento da verificare".
// =====================================================================

export const VERSIONE_CATALOGO = "Scheda contenuti v13";

// --- Regole generali: gravità, priorità, tempo di intervento -------------------------
export const GRAVITA = {
  alta:  { etichetta: "ALTO",  priorita: "Alta",  sla: "Immediato", ordine: 0,
           cosaSuccede: "Si ferma l'attività nell'area finché non è risolto" },
  media: { etichetta: "MEDIO", priorita: "Media", sla: "Entro 3 giorni", ordine: 1,
           cosaSuccede: "Si programma l'intervento in settimana" },
  bassa: { etichetta: "BASSO", priorita: "Bassa", sla: "Entro 7 giorni", ordine: 2,
           cosaSuccede: "Si sistema nel normale giro di manutenzione" },
};

// --- Regole generali per l'AI (non compaiono nell'app) ----------------
export const REGOLE_AI = [
  "Segnalare solo ciò che si vede nella foto. Non dedurre ciò che non è visibile.",
  "Non stimare misure (altezze, distanze, larghezze): dire solo se un elemento c'è o manca. Eccezione: il distacco tra impalcato del ponteggio e muratura (scheda 1, caso 1_distacco) si valuta solo per confronto con la larghezza di una tavola dell'impalcato, e solo se è evidente.",
  "Non citare mai norme, articoli, leggi o cifre. I requisiti e i riferimenti li aggiunge l'app a partire dal codice del caso.",
  "Se la foto è dubbia (lontana, buia, controluce, angolazione): non segnalare come certo, usare certezza 'verifica_necessaria' e chiedere una foto più vicina o da un'altra angolazione.",
  "Un solo rilievo per ogni condizione e per ogni punto dell'area: non ripetere lo stesso problema. Se una persona manca di più DPI, un solo rilievo.",
  "Se in una foto ci sono più rischi, elencarli tutti, dal più grave al meno grave, fino a un massimo di 6 per foto.",
  "Se non si vede nessuno dei rischi previsti, usare esito 'nessun_rischio'.",
  "Se la foto non mostra un'area di lavoro (ufficio, persona in primo piano, oggetto singolo), usare esito 'foto_non_idonea' e chiedere un'altra foto.",
  "Scrivere in italiano, in linguaggio da cantiere, con frasi brevi e con i termini usati nelle schede (corrente intermedio, fermapiede, ecc.).",
  "L'app è un supporto alla verifica: la valutazione e la decisione restano del verificatore, che può confermare, modificare o scartare ogni rilievo.",
  "Inciampo vicino a un bordo: se un rilievo delle schede 4 o 5 si trova vicino a un bordo, a un'apertura o a un lucernario (protetti o no), scriverlo in cosa_si_vede ('ostacolo vicino al bordo'). Se il bordo non è protetto, segnalare anche la scheda 1. Non stimare la distanza: usare 'vicino' solo quando è evidente.",
];

// --- Schede rischio ----------------------------------------------------
// fuoriServizio: "si" | "no" | "dipende" (dipende = sì solo se persona esposta)
export const SCHEDE = [
  {
    "n": 1,
    "nome": "Caduta dall'alto per parapetto mancante o botola aperta",
    "rischio": "CADUTA DALL'ALTO",
    "gravita": "alta",
    "fuoriServizio": "si",
    "messaggioFuoriServizio": "Interdire l'area fino alla messa in sicurezza",
    "azioni": [
      "Delimitare temporaneamente l'intera area inibendo il passaggio",
      "Fare apporre opere provvisionali sostitutive temporaneamente",
      "Vietare l'accesso alle persone non autorizzate fino alla messa in sicurezza",
      "Verificare altre aperture o bordi non protetti nella stessa area",
      "Programmare la protezione definitiva (parapetto o copertura fissata)"
    ],
    "casi": [
      {
        "id": "1_bordo",
        "nome": "Bordo di solaio o ponteggio",
        "descrizione": "Bordo di solaio o ponteggio: parapetto assente o incompleto",
        "testoFoto": "Parapetto mancante o incompleto",
        "requisito": "Parapetto alto almeno 1 m, con corrente intermedio e tavola fermapiede alta almeno 20 cm (per i ponteggi metallici fissi autorizzati: almeno 95 cm e 15 cm, art. 138), integro e ben fissato",
        "tipo": "Legge + norma tecnica",
        "riferimento": {
          "testo": "D.Lgs. 81/08 artt. 126 e 138, All. XVIII; UNI EN 13374; INAIL 2018",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 115 c.1 (testo modificato dal DL 159/2025, conv. L. 198/2025): le protezioni collettive, in particolare parapetti e reti, vanno adottate prima dei DPI. Art. 126: impalcati, ponti di servizio, passerelle e andatoie posti a più di 2 m devono avere su tutti i lati verso il vuoto un robusto parapetto. Allegato XVIII p. 2.1.5: margine superiore del parapetto ad almeno 1 m dal piano di calpestio, tavola fermapiede alta almeno 20 cm, luce verticale tra correnti e fermapiede non oltre 60 cm, correnti e fermapiede applicati all'interno dei montanti. Art. 138: per i ponteggi metallici fissi autorizzati è ammessa una deroga all'art. 126, con parapetto alto almeno 95 cm e fermapiede alto almeno 15 cm dal piano di calpestio. Norme tecniche: UNI EN 13374:2025 (parapetti provvisori; in Italia solo classi A, B, A+C, B+C, con corrente intermedio e fermapiede) e UNI 11996:2025 (parapetti permanenti). Nota: l'Allegato IV p. 1.7.2 (fermapiede almeno 15 cm) vale per i luoghi di lavoro, non per i cantieri. Per il ponteggio: Allegato XIX (verifiche di sicurezza dei ponteggi metallici fissi); UNI EN 12810-1/-2 (ponteggi di facciata) e UNI EN 12811-1/-2/-3 (attrezzature provvisionali di lavoro). Buona prassi: INAIL, Quaderni tecnici per i cantieri temporanei o mobili (2018)."
        },
        "suggerimento": "Installare parapetto robusto alto almeno 100 cm con corrente intermedio e fermapiede"
      },
      {
        "id": "1_distacco",
        "nome": "Distacco tra impalcato del ponteggio e muratura",
        "descrizione": "Distacco tra impalcato del ponteggio e muratura: piano di calpestio distante dal muro, senza parapetto interno",
        "testoFoto": "Impalcato distante dal muro",
        "requisito": "Il piano di calpestio dell'impalcato non deve distare più di 20 cm dalla muratura; se il distacco è maggiore serve un parapetto anche sul lato interno del ponteggio",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 138 c. 2",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 138 c.2 (ponteggi fissi): è consentito un distacco delle tavole del piano di calpestio dalla muratura non superiore a 20 cm. Se il distacco è maggiore, il ponteggio deve avere il parapetto anche sul lato interno (INAIL, schede «Cantieri in sicurezza»). Riferimento di confronto per la foto: le tavole dell'impalcato in legno sono larghe almeno 20 cm (Allegato XVIII p. 2.1.4)."
        },
        "suggerimento": "Avvicinare l'impalcato alla muratura (tavole o mensole di completamento) oppure montare il parapetto sul lato interno del ponteggio"
      },
      {
        "id": "1_botola",
        "nome": "Botola o apertura nel pavimento",
        "descrizione": "Botola o apertura nel pavimento: vuoto o apertura non protetta",
        "testoFoto": "Protezione non conforme o mancante",
        "requisito": "Chiusura con copertura completa e resistente, o parapetto su tutti i lati, o altra opera provvisionale di perimetrazione",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 146 c. 1-2; INAIL 2018",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 146 c.1: le aperture nei solai o nelle piattaforme di lavoro vanno circondate da normale parapetto con tavola fermapiede, oppure coperte con tavolato solidamente fissato e di resistenza non inferiore a quella del piano di calpestio dei ponti di servizio. Art. 146 c.2: se l'apertura serve al passaggio di materiali o persone, un lato del parapetto può essere una barriera mobile non asportabile, da aprire solo per il tempo del passaggio. Buona prassi: INAIL, Quaderni tecnici per i cantieri temporanei o mobili (2018)."
        },
        "suggerimento": "Chiudere la botola con idonea copertura resistente, o installare parapetto alto almeno 100 cm con corrente intermedio e fermapiede, o altro sistema che impedisca la caduta"
      },
      {
        "id": "1_vano",
        "nome": "Vano nel muro verso il vuoto",
        "descrizione": "Vano nel muro verso il vuoto: finestra, porta o vano senza parapetto né sbarramento",
        "testoFoto": "Parapetto o sbarramento mancante",
        "requisito": "Le aperture nei muri che danno sul vuoto, o i vani profondi più di 0,50 m, devono avere parapetto normale con fermapiede oppure essere sbarrati in modo da impedire la caduta",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 146 c. 3; UNI EN 13374; INAIL 2018",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 146 c.3: le aperture nei muri che danno sul vuoto, o i vani profondi più di 0,50 m, devono avere normale parapetto con tavola fermapiede oppure essere sbarrati in modo da impedire la caduta delle persone. INAIL, Quaderni tecnici per i cantieri temporanei o mobili (2018). Norme di riferimento UNI EN 13374; UNI 11996"
        },
        "suggerimento": "Chiudere il vano con parapetto completo (corrente superiore, corrente intermedio, fermapiede) o con uno sbarramento fissato"
      }
    ],
    "ai": {
      "cosaVedere": "Bordo di solaio, balcone, copertura, rampa di scale o ponteggio da cui una persona può cadere nel vuoto, dove il parapetto manca oppure è incompleto (manca il corrente superiore, il corrente intermedio o la tavola fermapiede). Apertura nel pavimento o nel solaio (botola, foro per scale o impianti, vano ascensore) senza copertura resistente e senza parapetto intorno. Contano anche le protezioni solo apparenti: catena, nastro, corda, pannello appoggiato e non fissato. Contano come protezione mancante anche: parapetto piegato, divelto o con montanti o correnti staccati dall'ancoraggio; barriera mobile (cancelletto) su un'apertura di passaggio lasciata aperta; vano nel muro (finestra, porta, vano) che dà sul vuoto senza parapetto o sbarramento. Distacco evidente tra il piano di calpestio dell'impalcato del ponteggio e la muratura: lo spazio vuoto è chiaramente più largo di una tavola dell'impalcato (circa 4 tubi del ponteggio affiancati) e sul lato verso il muro non c'è parapetto. Non misurare: segnalare solo se il distacco è evidente.",
      "comeRiconoscere": "Struttura tubolare con impalcati, o bordo esterno di solaio o copertura: caso 1_bordo ('Bordo di solaio o ponteggio'). Foro, botola o vano nel piano di calpestio: caso 1_botola ('Botola o apertura nel pavimento'). Se il tipo non si capisce, usare il caso 1_bordo ('Bordo di solaio o ponteggio'), che ha il suggerimento più cautelativo (parapetto completo). Apertura in una parete verticale che dà sul vuoto: caso 1_vano ('Vano nel muro verso il vuoto'). Vuoto tra il bordo interno dell'impalcato e la facciata dell'edificio: caso 1_distacco ('Distacco tra impalcato del ponteggio e muratura').",
      "cosaNonE": "Parapetto presente e completo, anche se sporco, scrostato o di colore diverso. Apertura coperta da piastra o grigliato fissato e resistente. Apertura protetta da parapetto su tutti i lati. Bordo con muro pieno o parete alta come un parapetto. Dislivello evidentemente minimo (un gradino, un cordolo). Foro troppo piccolo per far cadere una persona. Attenzione: un parapetto piegato, rotto o staccato non è 'completo', anche se tutti gli elementi ci sono. Barriera mobile chiusa e fissata: l'apertura è protetta. Vano con parapetto o sbarramento fissato: è protetto. Lucernari e lastre non calpestabili sulla copertura: è la scheda 7. Distacco ampio ma con parapetto completo sul lato interno del ponteggio: non è una non conformità.",
      "fotoDubbia": "Se il bordo o l'apertura non si vedono bene, la foto è troppo lontana, controluce o troppo buia per capire se c'è una protezione o una copertura, non segnalare come certo: scrivere 'Verifica necessaria' e chiedere una foto più vicina. Non stimare altezze o dimensioni. Se il distacco sembra simile alla larghezza di una tavola, oppure la foto è presa da terra o di lato e il distacco non si vede bene, scrivere 'Verifica necessaria' e chiedere una foto scattata dall'impalcato verso il muro.",
      "confronto": "Elencare quali elementi del requisito si vedono e quali mancano: corrente superiore, corrente intermedio, tavola fermapiede, copertura fissata, parapetto su tutti i lati. Descrivere ciò che si vede (es. 'solo una catena', 'copertura appoggiata non fissata') senza stimare altezze in centimetri. Per il distacco: larghezza dello spazio vuoto rispetto a una tavola dell'impalcato; presenza del parapetto sul lato interno."
    }
  },
  {
    "n": 2,
    "nome": "Caduta dall'alto per scala alla marinara senza gabbia",
    "rischio": "CADUTA DALL'ALTO",
    "gravita": "media",
    "fuoriServizio": "dipende",
    "messaggioFuoriServizio": "Fermare il lavoro sulla scala e vietarne l'uso fino alla messa in sicurezza",
    "notaFuoriServizio": "Proposto solo se c'è una persona sulla scala. Se la scala non è in uso restano le azioni immediate.",
    "azioni": [
      "Se presenza di persone sulla scala, farle scendere in sicurezza e segnalare con cartello di divieto di accesso",
      "Se la scala deve essere usata comunque, usare un dispositivo anticaduta guidato oppure imbracatura con doppio cordino agganciato a punti di ancoraggio idonei",
      "Verificare che le altre scale fisse dell'area abbiano la gabbia",
      "Programmare l'installazione della gabbia o del sistema anticaduta"
    ],
    "casi": [
      {
        "id": "2_scala",
        "nome": "Scala fissa a pioli (alla marinara) alta, senza gabbia",
        "descrizione": "Scala alla marinara senza protezione posteriore (gabbia di sicurezza)",
        "testoFoto": "Scala fissa senza gabbia di protezione",
        "requisito": "Le scale fisse a pioli più alte di 5 m e con inclinazione oltre 75° devono avere una gabbia di sicurezza oppure un sistema individuale anticaduta",
        "tipo": "Legge + norma tecnica",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 113 c. 2",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 113 c.2 (sostituito dal DL 159/2025, conv. L. 198/2025): le scale verticali permanenti più alte di 5 m, con inclinazione superiore a 75°, fissate a un supporto e usate come mezzo di accesso, devono avere, in alternativa e in base alla valutazione del rischio, un sistema di protezione individuale contro le cadute (art. 115) oppure una gabbia di sicurezza. I pioli devono distare almeno 15 cm dalla parete; con la gabbia, la parete della gabbia opposta ai pioli non deve distare più di 60 cm da essi. Per le scale installate entro il 31/10/2025 il nuovo comma si applica dal 1/2/2026. Norme tecniche: UNI EN ISO 14122-4 (scale fisse); UNI EN 353-1 (dispositivi anticaduta di tipo guidato su linea di ancoraggio rigida)."
        },
        "suggerimento": "Installare gabbia di protezione o sistema anticaduta a guida; fino a quel momento limitare l'uso della scala"
      }
    ],
    "ai": {
      "cosaVedere": "Scala fissa a pioli, verticale (alla marinara), ancorata a una parete, una struttura o un serbatoio, di altezza evidente (più piani), senza gabbia o struttura di protezione che circondi la schiena di chi sale. Indicare sempre se una persona sta usando la scala: serve per decidere il fuori servizio.",
      "comeRiconoscere": "Un solo caso. Distinguere dalla scala portatile (appoggiata, non fissata): non rientra in questa condizione. Codice caso: 2_scala.",
      "cosaNonE": "Scala fissa bassa, di altezza modesta (accesso a un piccolo piano rialzato), che non richiede gabbia. Scala con gabbia o con sistema anticaduta a guida. Scala portatile appoggiata. Scala a gradini con corrimano.",
      "fotoDubbia": "Se non si vede l'altezza complessiva della scala o la parte posteriore, non segnalare come certo: scrivere 'Verifica necessaria' e chiedere una foto che mostri tutta la scala. Non stimare l'altezza in metri.",
      "confronto": "Presenza o assenza della gabbia o del sistema anticaduta a guida. Presenza di una persona sulla scala. Stato visibile degli ancoraggi alla parete."
    }
  },
  {
    "n": 3,
    "nome": "Caduta dall'alto per persona in quota senza protezione anticaduta",
    "rischio": "CADUTA DALL'ALTO",
    "gravita": "alta",
    "fuoriServizio": "si",
    "messaggioFuoriServizio": "Fermare subito il lavoro in quota finché la persona non è protetta",
    "azioni": [
      "Fermare il lavoro in quota",
      "Far scendere la persona in sicurezza",
      "Verificare imbracatura, cordino e punto di ancoraggio",
      "Individuare un ancoraggio o una linea vita idonei",
      "Verificare formazione e addestramento all'uso dei DPI anticaduta"
    ],
    "casi": [
      {
        "id": "3_assente",
        "nome": "Imbracatura assente",
        "descrizione": "Imbracatura assente: persona in quota senza protezione anticaduta",
        "testoFoto": "Persona in quota senza imbracatura",
        "requisito": "Chi lavora in quota senza protezioni collettive (parapetto) deve usare un sistema di protezione individuale anticaduta: imbracatura con cordino collegato a un punto di ancoraggio idoneo",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 artt. 111 e 115",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 111 c.1 lett. a: nei lavori in quota va data priorità alle misure di protezione collettiva. Art. 115 (testo modificato dal DL 159/2025, conv. L. 198/2025): prima le misure collettive (parapetti, reti); i sistemi individuali anticaduta si usano solo se le misure collettive non sono attuabili; tra questi l'ordine di preferenza è trattenuta, posizionamento, accesso e posizionamento con funi e, per ultimo, arresto caduta. Norme tecniche: UNI EN 363 (sistemi individuali per la protezione contro le cadute) e UNI 11158 (guida per la selezione e l'uso dei sistemi di protezione individuale dalle cadute)."
        },
        "suggerimento": "Far scendere la persona, oppure farle indossare imbracatura e cordino agganciati a un ancoraggio idoneo"
      },
      {
        "id": "3_non_agganciata",
        "nome": "Imbracatura non agganciata",
        "descrizione": "Imbracatura non agganciata: cordino non collegato a un ancoraggio",
        "testoFoto": "Imbracatura non agganciata",
        "requisito": "L'imbracatura deve essere collegata con il cordino a un ancoraggio idoneo durante tutto il lavoro in quota",
        "tipo": "Legge + norma tecnica",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 115",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 115 (testo modificato dal DL 159/2025): il sistema individuale è composto da un dispositivo di presa del corpo collegato a un punto di ancoraggio sicuro; senza collegamento il sistema non protegge. Norme tecniche dei componenti: UNI EN 361 (imbracature per il corpo), UNI EN 354 (cordini), UNI EN 355 (assorbitori di energia). UNI EN 363 (sistemi individuali per la protezione contro le cadute) e UNI 11158 (guida per la selezione e l'uso)."
        },
        "suggerimento": "Agganciare il cordino a un ancoraggio idoneo prima di proseguire il lavoro"
      },
      {
        "id": "3_ancoraggio",
        "nome": "Agganciata a struttura non idonea",
        "descrizione": "Agganciata male: ancoraggio non idoneo",
        "testoFoto": "Aggancio a struttura non idonea",
        "requisito": "Il punto di ancoraggio deve poter sostenere il carico di una caduta (struttura resistente o linea vita)",
        "tipo": "Legge + norma tecnica",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 115; UNI EN 795",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 115: il collegamento deve essere fissato a un punto di ancoraggio sicuro. Norme tecniche: UNI EN 795 (dispositivi di ancoraggio); UNI 11560:2022 (sistemi di ancoraggio permanenti in copertura: la linea vita è un ancoraggio per i DPI, non una protezione collettiva). UNI EN 363 (sistemi individuali per la protezione contro le cadute) e UNI 11158 (guida per la selezione e l'uso)."
        },
        "suggerimento": "Spostare l'aggancio su un ancoraggio certificato o su una linea vita"
      },
      {
        "id": "3_piattaforma",
        "nome": "Piattaforma senza trattenuta",
        "descrizione": "Piattaforma elevabile: imbracatura di trattenuta assente",
        "testoFoto": "Piattaforma senza trattenuta",
        "requisito": "Nelle piattaforme elevabili l’operatore deve indossare imbracatura con cordino di trattenuta agganciato al punto previsto, anche se c’è il parapetto",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 115; manuale PLE",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 115 (testo modificato dal DL 159/2025): tra i sistemi individuali va preferita la trattenuta. Nelle piattaforme di lavoro mobili elevabili (PLE) l'operatore indossa un sistema di trattenuta collegato al punto di ancoraggio indicato dal fabbricante all'interno del cestello (guida INAIL «Parapetti» 2026, par. 8.2.2; manuale d'uso della PLE; norma di prodotto UNI EN 280). UNI EN 363 (sistemi individuali per la protezione contro le cadute) e UNI 11158 (guida per la selezione e l'uso)."
        },
        "suggerimento": "Far indossare imbracatura e cordino di trattenuta prima di operare"
      }
    ],
    "ai": {
      "cosaVedere": "Persona che lavora o si muove su tetto, bordo di solaio, ponteggio, piattaforma o altra posizione con rischio di caduta nel vuoto, senza parapetto o altra protezione collettiva, e: senza imbracatura visibile; oppure con imbracatura ma con cordino libero o penzolante; oppure con cordino agganciato a un elemento evidentemente inadeguato (tubo sottile, ringhiera, cavo, tavola). Persona in cestello o piattaforma elevabile senza imbracatura e cordino di trattenuta, anche se la piattaforma ha il parapetto Conta come 'agganciata a struttura non idonea' anche il cordino agganciato al parapetto: il parapetto non è un punto di ancoraggio per i DPI anticaduta. Per il ponteggio in fase di montaggio o smontaggio vedere 'Se la foto è dubbia'.",
      "comeRiconoscere": "Nessuna imbracatura addosso: caso 3_assente. Imbracatura visibile ma cordino non collegato: caso 3_non_agganciata. Cordino collegato a un elemento chiaramente non resistente: caso 3_ancoraggio. Se non si capisce, scrivere 'Verifica necessaria'. Persona in cestello o piattaforma senza imbracatura: caso 3_piattaforma",
      "cosaNonE": "Persona a terra o su un piano fisso protetto da parapetto completo (esclusi cestelli e piattaforme elevabili). Persona lontana, di spalle o coperta di cui non si vede l'equipaggiamento. Mancanza di elmetto o gilet: è la scheda 6.",
      "fotoDubbia": "Se la persona è lontana, di spalle o coperta e non si capisce se indossa l'imbracatura o dove è agganciata, non segnalare come certo: scrivere 'Verifica necessaria' e chiedere una foto più vicina. Non giudicare la resistenza reale dell'ancoraggio: segnalare solo i casi evidentemente inadeguati. Copertura a falda visibilmente inclinata con la persona protetta solo dal parapetto: non giudicare se il parapetto è adeguato. Scrivere 'Verifica necessaria – classe e altezza del parapetto dipendono dalla pendenza della falda e dall'altezza di caduta: verificarle sul posto'. Ponteggio in fase di montaggio o smontaggio (impalcati o parapetti dei piani superiori non ancora montati) con l'operatore agganciato agli elementi del telaio del ponteggio: non segnalare come non conformità. Scrivere 'Verifica necessaria – in montaggio e smontaggio l'aggancio al telaio è ammesso solo se previsto dal PiMUS e dal libretto del fabbricante (di norma con doppio cordino)'.",
      "confronto": "Presenza dell'imbracatura. Presenza e posizione del cordino. Elemento a cui è agganciato. Presenza di parapetto o altra protezione collettiva nell'area."
    }
  },
  {
    "n": 4,
    "nome": "Inciampo per materiale a terra sui passaggi",
    "rischio": "INCIAMPO",
    "gravita": "bassa",
    "fuoriServizio": "no",
    "messaggioFuoriServizio": "",
    "azioni": [
      "Rimuovere il materiale dal passaggio",
      "Riordinare i materiali in un'area di deposito dedicata",
      "Sistemare o proteggere i cavi e i tubi",
      "Indicare un percorso alternativo libero",
      "Verificare le altre vie di passaggio dell'area"
    ],
    "casi": [
      {
        "id": "4_materiali",
        "nome": "Materiali o attrezzature depositati sul passaggio (compresi elementi di ponteggio da montare)",
        "descrizione": "Materiali o attrezzature a terra sul passaggio",
        "testoFoto": "Passaggio ostruito da materiali",
        "requisito": "Le vie di circolazione devono essere sgombre da ostacoli; i materiali vanno depositati ordinatamente fuori dai passaggi",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 108, All. XIII",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 108: durante i lavori va assicurata nei cantieri la viabilità delle persone e dei veicoli (con le prescrizioni dell'Allegato XVIII, punto 1). Allegato XIII, 'Prescrizioni per i posti di lavoro nei cantieri', punto 7: vie di circolazione e zone di pericolo. Buona prassi: INAIL, valutazione del rischio di caduta in piano (2021)."
        },
        "suggerimento": "Rimuovere o riordinare i materiali in un'area di deposito, lasciando il passaggio libero"
      },
      {
        "id": "4_cavi",
        "nome": "Cavi o tubi stesi a terra sul passaggio",
        "descrizione": "Cavi o tubi stesi a terra sul passaggio",
        "testoFoto": "Cavi stesi sul percorso",
        "requisito": "I cavi e i tubi non devono attraversare i passaggi, oppure devono essere protetti (passacavi) o sollevati",
        "tipo": "Buona prassi",
        "riferimento": {
          "testo": "Buona prassi (CEI 64-17)",
          "verificato": true,
          "esteso": "Buona prassi. Riferimenti tecnici: Norma CEI 64-8, Parte 7, Sezione 704 (impianti elettrici nei cantieri) e Guida CEI 64-17: i cavi vanno posati in modo da non intralciare i passaggi e da non essere danneggiati (sollevati, interrati o protetti con passacavi). Buona prassi: INAIL, valutazione del rischio di caduta in piano (2021)."
        },
        "suggerimento": "Sollevare i cavi e i tubi o cambiarne il percorso. Se un cavo elettrico deve restare a terra (a volte non c'è alternativa), proteggerlo con un passacavo o una copertura apposita, adatta al calpestio e al passaggio dei mezzi"
      }
    ],
    "ai": {
      "cosaVedere": "Oggetti mobili appoggiati a terra su un passaggio o in una zona dove le persone camminano: materiali da costruzione, elementi di ponteggio da montare, attrezzature, cavi o tubi stesi. È un passaggio se è un corridoio, un accesso, una via evidente o se ci sono tracce di calpestio. Contano anche funi, cordini e linee vita stesi a terra sul passaggio: vanno nel caso 4_cavi. Cavo elettrico steso a terra sul passaggio senza passacavo o copertura di protezione: caso 4_cavi.",
      "comeRiconoscere": "Materiali e attrezzature (oggetti) e cavi o tubi (linee flessibili) sono due casi, con suggerimenti diversi. Codici: 4_materiali (materiali e attrezzature), 4_cavi (cavi o tubi).",
      "cosaNonE": "Materiale ordinatamente depositato in un'area delimitata o lungo un muro, lontano dal percorso. Elementi fissi che sporgono (è la scheda 5). Oggetti che non invadono il passaggio e lasciano una via libera ampia. Cavo elettrico a terra protetto da passacavo o copertura apposita: non è una non conformità.",
      "fotoDubbia": "Se non si capisce dov'è il passaggio o se l'oggetto lo ostruisce davvero, scrivere 'Verifica necessaria' e chiedere una foto più ampia. Non segnalare piccoli oggetti isolati (un attrezzo, un pezzo di legno) se il passaggio resta ampio e libero.",
      "confronto": "Tipo di oggetto. Se occupa tutta o parte della larghezza del passaggio. Se esiste un percorso alternativo libero. Se l'ostacolo è vicino a un bordo, a un'apertura o a un lucernario: applicare la regola generale 11."
    }
  },
  {
    "n": 5,
    "nome": "Inciampo per strutture sporgenti a terra",
    "rischio": "INCIAMPO",
    "gravita": "bassa",
    "fuoriServizio": "no",
    "messaggioFuoriServizio": "",
    "azioni": [
      "Segnalare l'ostacolo con nastro o vernice ben visibile",
      "Proteggere la parte sporgente (coprire staffe e ferri)",
      "Ricollocare, accorciare o eliminare l'elemento se possibile",
      "Delimitare il passaggio o deviare il percorso",
      "Verificare altri punti analoghi nella stessa zona"
    ],
    "casi": [
      {
        "id": "5_ponteggio",
        "nome": "Elementi di ponteggio sporgenti (basi, ancoraggi, tubi)",
        "descrizione": "Elemento fisso sporgente a terra nella zona di passaggio",
        "testoFoto": "Elemento sporgente sul percorso",
        "requisito": "I passaggi devono essere liberi da ostacoli; se non è possibile rimuoverli, gli ostacoli devono essere protetti e segnalati",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 108, All. XXVIII",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 108 e Allegato XIII p. 7: le vie di circolazione nel cantiere devono restare praticabili. Allegato XXVIII p. 1: gli ostacoli e i punti di pericolo si segnalano con bande gialle e nere (oppure rosse e bianche) inclinate di circa 45°, di dimensioni commisurate all'ostacolo. Per gli elementi del ponteggio: Allegati XVIII e XIX; UNI EN 12810 e UNI EN 12811."
        },
        "suggerimento": "Proteggere e segnalare l'elemento sporgente (colore, nastro, protezione), oppure ricollocarlo"
      },
      {
        "id": "5_staffe",
        "nome": "Staffe, ferri o altri elementi fissi sporgenti",
        "descrizione": "Elemento fisso sporgente a terra nella zona di passaggio",
        "testoFoto": "Elemento sporgente sul percorso",
        "requisito": "I passaggi devono essere liberi da ostacoli; se non è possibile rimuoverli, gli ostacoli devono essere protetti e segnalati",
        "tipo": "Legge",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 108, All. XXVIII",
          "verificato": true,
          "esteso": "Come per gli elementi di ponteggio: D.Lgs. 81/08 art. 108, Allegato XIII p. 7, Allegato XXVIII p. 1 (segnalazione degli ostacoli a bande gialle e nere)."
        },
        "suggerimento": "Proteggere o coprire la parte sporgente e segnalarla, oppure accorciarla o eliminarla"
      }
    ],
    "ai": {
      "cosaVedere": "Elementi fissi, o ancorati a una struttura, che sporgono dal terreno o dal piano di calpestio, o dal perimetro di una struttura (ponteggio), in una zona dove si cammina: staffe, ferri, tubi, basi di ponteggio, piastre. Valgono se non sono protetti o segnalati.",
      "comeRiconoscere": "Elemento fisso o ancorato: questa condizione. Elemento mobile appoggiato a terra: scheda 4. Codici: 5_ponteggio (elementi di ponteggio), 5_staffe (staffe, ferri o altri elementi fissi).",
      "cosaNonE": "Elementi sporgenti già protetti o segnalati. Sporgenze in alto, sopra la testa (rischio urto, non inciampo). Elementi lontani dai passaggi.",
      "fotoDubbia": "Se non si capisce se l'elemento è fisso o appoggiato, o se si trova su un passaggio, trattarlo come 'materiale a terra' (scheda 4, caso 4_materiali) oppure chiedere una foto più chiara.",
      "confronto": "Se l'elemento è protetto o segnalato. Quanto invade il passaggio (poco o molto). Se esiste un percorso alternativo libero. Se l'elemento sporgente è vicino a un bordo, a un'apertura o a un lucernario: applicare la regola generale 11."
    }
  },
  {
    "n": 6,
    "nome": "Mancanza DPI",
    "rischio": "MANCANZA DPI",
    "gravita": "media",
    "fuoriServizio": "no",
    "messaggioFuoriServizio": "",
    "azioni": [
      "Far indossare subito il DPI mancante",
      "Verificare che il DPI sia disponibile",
      "Ricordare l'obbligo a tutti i presenti",
      "Verificare la consegna dei DPI e la formazione",
      "Controllare gli altri lavoratori della zona"
    ],
    "dpi": {
      "elmetto": {
        "nome": "elmetto",
        "requisito": "Il casco di protezione è obbligatorio",
        "tipo": "DVR/POS",
        "riferimento": {
          "testo": "DVR/POS",
          "verificato": true,
          "esteso": "DVR/POS del cantiere (nella demo si assume che richieda l'elmetto). D.Lgs. 81/08 artt. 75 (obbligo di uso dei DPI), 77 (obblighi del datore di lavoro), 78 (obblighi dei lavoratori); Allegato VIII: gli elmetti sono indicati per i lavori edili, in particolare sopra, sotto o vicino a impalcature e posti sopraelevati e nel montaggio e smontaggio dei ponteggi. Norma per verificare il DPI: UNI EN 397 (elmetti di protezione per l'industria). Per gli elmetti con sottogola nei lavori in quota: UNI EN 12492."
        },
        "suggerimento": "Far indossare l'elmetto a tutte le persone presenti nell'area di lavoro"
      },
      "gilet": {
        "nome": "gilet alta visibilità",
        "requisito": "Gli indumenti ad alta visibilità sono richiesti",
        "tipo": "DVR/POS",
        "riferimento": {
          "testo": "DVR/POS",
          "verificato": true,
          "esteso": "DVR/POS del cantiere (nella demo si assume che richieda il gilet ad alta visibilità). D.Lgs. 81/08 artt. 75, 77, 78. Norma per verificare il DPI: UNI EN ISO 20471 (indumenti ad alta visibilità, classi 1, 2 e 3). Nei cantieri stradali in presenza di traffico il DI 22/01/2019 fissa la classe minima (classe 3 sulle strade principali)."
        },
        "suggerimento": "Far indossare il gilet ad alta visibilità"
      },
      "scarpe": {
        "nome": "scarpe antinfortunistiche",
        "requisito": "Calzature di sicurezza obbligatorie in cantiere",
        "tipo": "DVR/POS",
        "riferimento": {
          "testo": "DVR/POS",
          "verificato": true,
          "esteso": "DVR/POS del cantiere (nella demo si assume che richieda le calzature di sicurezza). D.Lgs. 81/08 artt. 75, 77, 78; Allegato VIII (calzature di sicurezza nei lavori edili). Norma per verificare il DPI: UNI EN ISO 20345 (calzature di sicurezza con puntale protettivo, categorie S1-S5)."
        },
        "suggerimento": "Far indossare le calzature di sicurezza"
      }
    },
    "casi": [
      {
        "id": "6_dpi",
        "nome": "DPI mancante o non indossato",
        "descrizione": "DPI mancante o non indossato",
        "testoFoto": "DPI non indossato",
        "requisito": "",
        "tipo": "DVR/POS",
        "riferimento": {
          "testo": "DVR/POS",
          "verificato": true,
          "esteso": ""
        },
        "suggerimento": ""
      }
    ],
    "ai": {
      "cosaVedere": "Persone presenti nell'area di lavoro senza: elmetto di protezione; gilet o indumento giallo o arancione ad alta visibilità; solo se ben visibili, scarpe antinfortunistiche. Elmetto in mano, appeso allo zaino o sul braccio conta come non indossato.",
      "comeRiconoscere": "Un solo rilievo per persona o gruppo. Elencando i DPI mancanti. Se mancano più DPI, nel requisito e nel suggerimento citare tutti quelli mancanti. Codice caso: 6_dpi; indicare nel campo dpi_mancanti tutti i DPI mancanti (elmetto, gilet, scarpe).",
      "cosaNonE": "Persone in ufficio, in baracca o in zone chiaramente fuori dal cantiere operativo. Persone di spalle o lontane di cui non si vede l'equipaggiamento. Imbracatura anticaduta (è la scheda 3). Il colore dell’elmetto non conta. Scarpe se non ben visibili. Altri DPI (guanti, occhiali protezione udito, etc) non segnalare.",
      "fotoDubbia": "Se la persona è lontana, di spalle o parzialmente coperta, non segnalare: chiedere una foto più vicina. Per scarpe segnalare solo se si vedono chiaramente.",
      "confronto": "Elenco dei DPI visibili e dei DPI mancanti per ogni persona o gruppo."
    }
  },
  {
    "n": 7,
    "nome": "Caduta dall'alto attraverso lucernari o coperture non calpestabili",
    "rischio": "CADUTA DALL'ALTO",
    "gravita": "alta",
    "fuoriServizio": "si",
    "messaggioFuoriServizio": "Vietare l'accesso alla copertura vicino al lucernario fino alla messa in sicurezza",
    "azioni": [
      "Fermare il lavoro sulla copertura vicino al lucernario",
      "Delimitare il lucernario e vietare il passaggio sopra e accanto",
      "Coprire il lucernario con tavole o grigliato fissati, oppure installare parapetto o rete",
      "Predisporre andatoie o tavole di ripartizione per i percorsi sulla copertura",
      "Verificare gli altri lucernari e le lastre della stessa copertura"
    ],
    "casi": [
      {
        "id": "7_lucernario",
        "nome": "Lucernario, lastra traslucida o copertura non calpestabile (es. fibrocemento) senza protezione",
        "descrizione": "Lucernario o lastra non calpestabile senza protezione",
        "testoFoto": "Lucernario non protetto",
        "requisito": "Prima di lavorare su lucernari e coperture va accertato che reggano il peso di persone e materiali; se la resistenza è dubbia, servono apprestamenti come tavole sopra le orditure, sottopalchi, protezioni sul lucernario e DPI anticaduta",
        "tipo": "Legge + norma tecnica",
        "riferimento": {
          "testo": "D.Lgs. 81/08 art. 148; UNI EN 15057; INAIL 2017",
          "verificato": true,
          "esteso": "D.Lgs. 81/08 art. 148 c.1: prima di lavorare su lucernari, tetti, coperture e simili, fermo restando l'obbligo di predisporre misure di protezione collettiva, va accertato che reggano il peso degli operai e dei materiali. Art. 148 c.2: se la resistenza è dubbia servono apprestamenti come tavole sopra le orditure, sottopalchi e DPI anticaduta. Interpello n. 6/2019: l'art. 148 impone comunque le misure di protezione collettiva. INAIL: Quaderno di ricerca, Esecuzione in sicurezza dei lavori in copertura. Misure di prevenzione e protezione, 2017; UNI EN 15057"
        },
        "suggerimento": "Coprire o recintare il lucernario con protezione fissata e resistente (grigliato, rete o parapetto); predisporre andatoie o tavole di ripartizione sui percorsi; dove serve, reti o sottopalchi sotto la copertura"
      }
    ],
    "ai": {
      "cosaVedere": "Copertura (tetto piano o a falde, capannone) con lucernari, cupolini, lastre traslucide o lastre sottili non calpestabili (fibrocemento, policarbonato), senza copertura fissata, rete, grigliato o parapetto intorno, in un punto dove le persone lavorano o passano. Conta anche il lucernario coperto solo da un telo, un cartone o una tavola appoggiata e non fissata. Indicare sempre se ci sono persone sulla copertura vicino al lucernario.",
      "comeRiconoscere": "Un solo caso. Lastre bianche o semitrasparenti e cupole in plastica sono lucernari. Le lastre ondulate grigie dei capannoni vecchi possono essere fibrocemento: trattarle come non calpestabili. Se è un foro aperto senza lastra (nel solaio o nella copertura) è la scheda 1, caso 1_botola ('Botola o apertura nel pavimento'). Codice caso: 7_lucernario.",
      "cosaNonE": "Lucernario con rete o grigliato fissato sopra, oppure con parapetto su tutti i lati. Lucernario in una zona chiaramente non accessibile e lontana dai percorsi. Copertura in calcestruzzo o con pannelli calpestabili. Lucernario a parete (finestra).",
      "fotoDubbia": "Se non si capisce se la lastra è un lucernario o un elemento calpestabile, o se sopra c'è una protezione, non segnalare come certo: scrivere 'Verifica necessaria' e chiedere una foto più vicina. Non giudicare la resistenza della copertura: segnalare solo i casi evidenti.",
      "confronto": "Presenza di protezione sul lucernario (rete, grigliato, copertura fissata, parapetto). Presenza di andatoie o tavole di ripartizione. Presenza di persone sulla copertura vicino al lucernario."
    }
  }
];

// --- Utilità --------------------------------------------------------------
export const TUTTI_I_CASI = SCHEDE.flatMap((s) => s.casi.map((c) => ({ ...c, scheda: s })));
// Codici delle versioni precedenti del catalogo, ricondotti ai casi attuali.
const ALIAS = { "1_generico": "1_bordo", "3_non_verificabile": "3_assente" };
export const trovaCaso = (id) => TUTTI_I_CASI.find((c) => c.id === (ALIAS[id] || id));

export function testoRiferimento(rif) {
  if (rif && rif.verificato && rif.testo) return rif.testo;
  if (rif && rif.nessunoSeBuonaPrassi) return "Buona prassi (nessun riferimento normativo)";
  return "Riferimento da verificare";
}

export function testoRiferimentoEsteso(rif) {
  if (rif && rif.verificato && rif.esteso) return rif.esteso;
  return testoRiferimento(rif);
}

/**
 * Costruisce la scheda completa che l'app mostra per un rilievo dell'AI.
 * Tutti i testi normativi arrivano dal catalogo, mai dall'AI.
 */
export function componiRilievo(r) {
  const caso = trovaCaso(r.caso);
  if (!caso) return null;
  const s = caso.scheda;
  const g = GRAVITA[s.gravita];

  let { requisito, tipo, suggerimento, descrizione, testoFoto } = caso;
  let riferimento = testoRiferimento(caso.riferimento);
  let riferimentoEsteso = testoRiferimentoEsteso(caso.riferimento);

  if (s.dpi) {
    const mancanti = (r.dpi_mancanti || []).filter((k) => s.dpi[k]);
    const lista = mancanti.length ? mancanti : ["elmetto"];
    const voci = lista.map((k) => s.dpi[k]);
    requisito = voci.map((v) => v.requisito).join(". ");
    suggerimento = voci.map((v) => v.suggerimento).join(". ");
    tipo = [...new Set(voci.map((v) => v.tipo))].join(" / ");
    riferimento = [...new Set(voci.map((v) => testoRiferimento(v.riferimento)))].join("; ");
    riferimentoEsteso = voci.map((v) => `${v.nome[0].toUpperCase()}${v.nome.slice(1)}: ${testoRiferimentoEsteso(v.riferimento)}`).join("\n");
    const nomi = voci.map((v) => v.nome).join(", ");
    descrizione = `DPI non indossato: ${nomi}`;
    testoFoto = `DPI non indossato: ${nomi}`;
  }

  let proponiFuoriServizio = s.fuoriServizio === "si" ||
    (s.fuoriServizio === "dipende" && !!r.persona_esposta);

  return {
    casoId: caso.id,
    schedaN: s.n,
    nomeScheda: s.nome,
    gravita: s.gravita,
    titolo: `RISCHIO ${g.etichetta} - ${s.rischio}`,
    descrizione,
    testoFoto,
    requisito,
    tipo,
    riferimento,
    riferimentoEsteso,
    suggerimento,
    azioni: s.azioni.map((a) => ({ testo: a, fatto: false })),
    fuoriServizio: {
      proponi: proponiFuoriServizio,
      messaggio: s.messaggioFuoriServizio,
      nota: s.notaFuoriServizio || "",
      attivo: false,
    },
    priorita: g.priorita,
    sla: g.sla,
    // Dati dall'AI (solo descrittivi)
    certezza: r.certezza === "verifica_necessaria" ? "verifica_necessaria" : "certo",
    cosaSiVede: r.cosa_si_vede || "",
    elementiPresenti: r.elementi_presenti || [],
    elementiMancanti: r.elementi_mancanti || [],
    personaEsposta: !!r.persona_esposta,
    richiestaFoto: r.richiesta_foto || "",
    stato: "Da valutare",
    nota: "",
  };
}
