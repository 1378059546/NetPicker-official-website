export default {
  meta: { name: 'Italiano', short: 'IT', htmlLang: 'it', ogLocale: 'it_IT' },

  common: {
    skip: 'Vai al contenuto principale',
    nav: { home: 'Panoramica', download: 'Download', guide: 'Guida', faq: 'FAQ', github: 'Repository GitHub' },
    actions: {
      download: 'Scarica per Windows',
      downloadShort: 'Scarica',
      guide: 'Leggi la guida',
      source: 'Vedi il codice sorgente',
      release: 'Note di rilascio',
      backHome: 'Torna alla panoramica',
    },
    footer: {
      blurb: 'Routing diviso per applicazione e blocco di Internet a livello di kernel per Windows 10 e 11.',
      product: 'Prodotto',
      resources: 'Risorse',
      project: 'Progetto',
      links: {
        releases: 'Versioni',
        readme: 'Documentazione',
        issues: 'Segnalazione bug',
        license: 'Licenza MIT',
        source: 'Codice sorgente',
        compat: 'Note di compatibilità WFP',
      },
      disclaimer:
        'NetPicker è software open source con licenza MIT. Il driver kernel attuale è firmato in test ed è pensato solo per prove personali; leggi le note di sicurezza prima di installarlo.',
      rights: '© 2026 Collaboratori di NetPicker.',
    },
    ui: {
      menu: 'Apri menu',
      close: 'Chiudi menu',
      toc: 'In questa pagina',
      copy: 'Copia',
      copied: 'Copiato',
      version: 'Versione',
      testBadge: 'Firmato in test',
      language: 'Lingua',
      newTab: 'Si apre in una nuova scheda',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Routing per applicazione e blocco di Internet per Windows',
      description:
        'Driver kernel WFP open source che collega ogni applicazione Windows all’adattatore di rete che scegli — o ne blocca completamente l’accesso a Internet. Fail-closed, senza proxy, con licenza MIT.',
      keywords:
        'NetPicker, routing per applicazione Windows, routing diviso per app, alternativa a ForceBindIP, bloccare Internet app Windows, driver kernel WFP, collegare app all’adattatore di rete, split tunneling',
    },
    hero: {
      badge: 'Open source · MIT · v0.1.0-test',
      title: 'Scegli l’adattatore di rete per ogni applicazione.',
      accent: 'Oppure tagliale Internet del tutto.',
      lead:
        'NetPicker usa un driver kernel di Windows Filtering Platform (WFP) per collegare ogni applicazione all’adattatore che scegli. Se quell’adattatore va offline, le app collegate vengono bloccate in modalità fail-closed: non ricadono mai silenziosamente sulla rotta predefinita.',
      note: 'Driver firmato in test · Windows 10 22H2 / 11 x64 · Richiede Secure Boot disattivato e la modalità test di Windows',
      chips: ['Routing diviso per app', 'Blocco app in un clic', 'TCP e UDP · IPv4 e IPv6'],
      visual: {
        alt: 'Interfaccia scura di NetPicker con app collegate a Ethernet 2, velocità in tempo reale e traffico per adattatore',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Fail-closed',
        blocked: '2 app bloccate',
      },
    },
    stats: [
      { value: '512', label: 'regole kernel condivise per routing e blocco' },
      { value: '8', label: 'processi correlati raggruppati per app' },
      { value: '0.18s', label: 'intervallo del watchdog dopo variazioni di adattatore o IP' },
      { value: 'MIT', label: 'gratis e open source' },
    ],
    problem: {
      eyebrow: 'Perché NetPicker',
      title: 'La rotta predefinita non dovrebbe decidere per te.',
      lead:
        'Portatili, doppia banda larga e tethering USB rendono normale avere due reti insieme. Il routing standard di Windows manda tutto sul gateway predefinito e la maggior parte degli strumenti risolve solo una parte del problema.',
      points: [
        {
          title: 'Due reti, un solo gateway predefinito',
          desc: 'Lavoro, gioco e download prendono la stessa strada a meno che l’app non collabori. Windows non offre un semplice interruttore di adattatore per applicazione.',
        },
        {
          title: 'I proxy coprono solo le app collaborative',
          desc: 'Molti giochi, messenger e programmi di aggiornamento ignorano i proxy di sistema e le impostazioni SOCKS. Inoltre un proxy aggiunge un altro salto e un altro punto di guasto.',
        },
        {
          title: 'Il binding ingenuo perde in caso di guasto',
          desc: 'Quando un adattatore cade, gli strumenti che agganciano solo le chiamate socket possono tornare all’interfaccia predefinita. NetPicker resta fail-closed: bloccato, mai esposto.',
        },
      ],
    },
    features: {
      eyebrow: 'Funzioni',
      title: 'Routing e blocco applicati nel kernel',
      lead:
        'Nessun proxy, nessun tunnel loopback, nessun polling per far rispettare le regole. NetPicker lavora a livello di Windows Filtering Platform, sotto le applicazioni stesse.',
      items: [
        {
          icon: 'route',
          title: 'Routing diviso a livello di kernel',
          desc: '{{ALE_BIND_REDIRECT}} e {{ALE_CONNECT_REDIRECT}} riscrivono nel kernel i binding dei flussi e le connessioni TCP. La modalità rigorosa gestisce anche le app UDP che si collegano da sole a un adattatore locale.',
        },
        {
          icon: 'shield',
          title: 'Fail-closed se l’adattatore si guasta',
          desc: 'Adattatore offline, disattivato o privo di una famiglia di indirizzi? Vengono bloccate solo le app collegate: usano l’adattatore di destinazione o niente. Le app non collegate continuano a funzionare.',
        },
        {
          icon: 'block',
          title: 'Blocco di Internet in un clic',
          desc: 'Sposta un’app nella lista di blocco per tagliarle del tutto Internet. Le regole rigorose senza destinazione e {{FwpsFlowAbort0}} interrompono i flussi TCP/UDP esistenti e bloccano quelli nuovi.',
        },
        {
          icon: 'layers',
          title: 'Processi correlati raggruppati automaticamente',
          desc: 'Programmi di aggiornamento, helper e componenti dei gestori di pacchetti nella stessa cartella di installazione (fino a 8) si uniscono in un gruppo. Comprimali, sposta l’intero gruppo o agisci su un singolo processo.',
        },
        {
          icon: 'chart',
          title: 'Traffico e connessioni in tempo reale',
          desc: 'Guarda velocità per app, throughput dell’adattatore con grafico a 60 secondi, socket attive e totali per adattatore che restano tra un riavvio e l’altro.',
        },
        {
          icon: 'sliders',
          title: 'Rigoroso, compatibile e pronto per la tray',
          desc: 'Passa tra modalità rigorosa e compatibile per ogni regola, chiudi nella tray di sistema, avvia con Windows e usa l’interfaccia in cinese semplificato, inglese, giapponese, tedesco, francese, spagnolo, italiano o coreano.',
        },
      ],
    },
    how: {
      eyebrow: 'Come funziona',
      title: 'Dall’installazione alla prima regola in pochi minuti',
      steps: [
        {
          title: 'Scegli l’adattatore di destinazione',
          desc: 'Seleziona Wi-Fi, Ethernet, uno smartphone collegato via USB o un’altra scheda di rete. NetPicker ne segue le famiglie di indirizzi e l’IP primario quando cambiano.',
        },
        {
          title: 'Aggiungi le app da instradare',
          desc: 'Trascina un .exe o un collegamento, oppure scegli app in esecuzione e installate dal selettore integrato. I processi correlati vengono aggiunti automaticamente.',
        },
        {
          title: 'Le regole sono subito attive',
          desc: 'Ogni app viene collegata immediatamente all’adattatore scelto. I socket esistenti richiedono un riavvio dell’app per applicare le nuove regole e, nel frattempo, non trapelano mai sulla rotta predefinita.',
        },
        {
          title: 'Chiudi nella tray e resta protetto',
          desc: 'Nascondi NetPicker nella tray di sistema e lascia attive le regole. Esci quando vuoi per rilasciare tutte le regole kernel mantenendo la configurazione.',
        },
      ],
    },
    screens: {
      eyebrow: 'Screenshot',
      title: 'Una console scura e essenziale per le tue rotte',
      lead: 'Tutto il necessario è in tre schermate: routing diviso, blocco app e impostazioni.',
      items: [
        {
          key: 'split',
          title: 'Routing diviso per applicazione',
          caption: 'App collegate all’adattatore selezionato, con modalità, velocità in tempo reale, totali dell’adattatore e connessioni attive.',
        },
        {
          key: 'picker',
          title: 'Aggiungi applicazioni',
          caption: 'Cerca app installate e in esecuzione, selezionane più di una o sfoglia qualsiasi file .exe o .lnk.',
        },
        {
          key: 'block',
          title: 'Blocco di Internet per app',
          caption: 'Sposta le app nella lista di blocco per interrompere subito le connessioni esistenti e fermare le nuove.',
        },
      ],
      languageNote:
        'Gli screenshot mostrano l’interfaccia in inglese, cinese semplificato o giapponese, dove disponibile. L’interfaccia dell’app supporta otto lingue: cinese semplificato, inglese, giapponese, tedesco, francese, spagnolo, italiano e coreano.',
    },
    compare: {
      eyebrow: 'Confronto',
      title: 'Un’alternativa moderna a ForceBindIP',
      lead:
        'ForceBindIP ha aperto la strada al binding per applicazione su Windows. NetPicker è pensato per Windows 10 e 11 dual-stack, con applicazione nel kernel, raggruppamento automatico dei processi e blocco delle app.',
      cols: ['Capacità', 'NetPicker', 'ForceBindIP', 'Proxy / VPN per app'],
      rows: [
        { label: 'Dove vengono applicate le regole', np: 'Driver kernel WFP', fb: 'Iniezione DLL in modalità utente', proxy: 'Livello applicativo o proxy' },
        { label: 'App TCP e UDP', np: 'Entrambi, riscritti nel kernel', fb: 'Dipende dall’app', proxy: 'Solo app compatibili con proxy' },
        { label: 'IPv4 e IPv6', np: 'Entrambi supportati', fb: 'Non è la priorità', proxy: 'Varia per prodotto' },
        { label: 'Se cade l’adattatore scelto', np: 'Fail-closed: app collegate bloccate', fb: 'Nessuna garanzia fail-closed', proxy: 'Di solito fail-open' },
        { label: 'Bloccare Internet di un’app', np: 'Integrato, interrompe i flussi aperti', fb: 'Non incluso', proxy: 'Obiettivo diverso' },
        { label: 'Processi correlati', np: 'Raggruppati automaticamente, fino a 8', fb: 'Aggiungere ogni percorso a mano', proxy: 'Per app, se supportato' },
        { label: 'Licenza e codice', np: 'MIT, completamente open source', fb: 'Freeware, codice chiuso', proxy: 'Per lo più proprietario' },
      ],
      note:
        'Il confronto riflette il comportamento documentato e le informazioni pubbliche su ForceBindIP a dicembre 2026. Il comportamento di proxy e VPN varia da prodotto a prodotto.',
    },
    safety: {
      title: 'Un driver firmato in test: prima conosci i compromessi',
      body:
        'Il driver kernel di NetPicker è firmato con un certificato di test locale, non da Microsoft. Windows lo carica solo con Secure Boot disattivato e la modalità test attiva. È un cambiamento reale alla sicurezza del PC, quindi installalo solo su una macchina tua e di cui ti fidi.',
      points: [
        'Secure Boot deve essere disattivato e la modalità test di Windows attiva; sul desktop compare la filigrana «Modalità test».',
        'Non adatto a macchine condivise, gestite dall’azienda o sensibili, né a configurazioni BitLocker in cui riavviare è scomodo.',
        'Anteprima tecnica: le app UWP non sono ancora supportate e il driver non è firmato WHQL.',
      ],
      link: 'Leggi le FAQ sulla sicurezza',
    },
    cta: {
      title: 'Prendi il controllo di ogni rotta.',
      lead: 'Scarica la build di test, collega la prima app in pochi minuti e leggi la guida se vuoi approfondire.',
      note: 'Gratis e open source con licenza MIT · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'Scarica NetPicker v0.1.0-test — Router e blocco per applicazione per Windows',
      description:
        'Scarica il pacchetto di test NetPicker per Windows 10/11 x64: driver kernel WFP, app desktop, programma di installazione e disinstallazione. 173 MiB, licenza MIT. Verifica lo SHA-256 e i requisiti.',
      keywords:
        'scaricare NetPicker, alternativa ForceBindIP download, routing per applicazione Windows download, software routing diviso, bloccare Internet app Windows, driver WFP download',
    },
    hero: {
      eyebrow: 'Download',
      title: 'Scarica NetPicker per Windows',
      lead:
        'L’ultima build di test include tutto il necessario: niente Python, nessun runtime e nessuna procedura guidata. Estrai la cartella, esegui lo script di installazione e riavvia una volta.',
    },
    card: {
      tag: 'Ultima build · Firmata in test',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '21 dicembre 2026',
      description:
        'Pacchetto portatile completo: l’app desktop NetPicker, il driver kernel WFP con certificato di test, il servizio helper, gli script di installazione e disinstallazione e le guide utente.',
      primary: 'Scarica .zip · 173 MiB',
      secondary: 'Vedi su GitHub Releases',
      hashLabel: 'SHA-256',
      details: [
        { k: 'Versione', v: 'v0.1.0-test' },
        { k: 'Dimensione file', v: '181.726.909 byte (173 MiB)' },
        { k: 'Piattaforma', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: 'Licenza', v: 'MIT' },
        { k: 'Pubblicato', v: '21 dic 2026' },
        { k: 'Commit sorgente', v: 'e277870' },
      ],
      checksumLink: 'SHA256SUMS.txt su GitHub',
      sourceLink: 'Sfoglia il codice su GitHub',
      warning:
        'Driver firmato in test: l’installazione richiede di disattivare Secure Boot e attivare la modalità test di Windows. Leggi i requisiti e le note di sicurezza prima di scaricare o installare.',
    },
    checksum: {
      title: 'Verifica il download',
      text: 'Confronta l’hash SHA-256 dello zip scaricato con il valore qui sotto o con il file SHA256SUMS.txt della release. Esegui in PowerShell:',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: 'Prima di installare',
      items: [
        'Windows 10 22H2 o Windows 11, 64 bit, con account amministratore.',
        'Secure Boot disattivato nel BIOS/UEFI: altrimenti Windows non carica il driver firmato in test.',
        'BitLocker o crittografia del dispositivo: esegui il backup della chiave di ripristino o sospendi la protezione. La modifica delle impostazioni di avvio può richiederla.',
        'Un computer tuo e di cui ti fidi, non una macchina condivisa, gestita dall’azienda o sensibile.',
        'L’antivirus potrebbe segnalare il driver di test o l’app in file singolo. Fidati della cartella estratta invece di disattivare l’antivirus.',
      ],
    },
    install: {
      eyebrow: 'Installazione',
      title: 'Installa in cinque passaggi',
      steps: [
        {
          title: 'Estrai l’intera cartella',
          desc: 'Estrai NetPicker-friend-test.zip in una posizione fissa come {{D:\\NetPicker}}. Tieni tutti i file insieme; non copiare solo {{NetPicker.exe}}.',
        },
        {
          title: 'Disattiva Secure Boot',
          desc: 'Riavvia ed entra nel BIOS/UEFI (di solito F2, Canc, F10 o Esc). In Security o Boot imposta Secure Boot su Disabled, salva e torna a Windows.',
        },
        {
          title: 'Esegui {{1-安装测试版.cmd}}',
          desc: 'Fai doppio clic sul primo script e conferma la richiesta UAC. Considera attendibile il certificato di test, attiva la modalità test di Windows e propone il riavvio.',
        },
        {
          title: 'Riavvia ed eseguilo di nuovo',
          desc: 'Dopo il riavvio, fai di nuovo doppio clic su {{1-安装测试版.cmd}}. Registra e avvia il driver e il servizio helper, poi apre NetPicker.',
        },
        {
          title: 'Aggiungi le prime app',
          desc: 'Scegli l’adattatore di destinazione, aggiungi un’app e verifica che il suo traffico passi dall’adattatore scelto. La filigrana «Modalità test» sul desktop è normale.',
        },
      ],
      note: 'Dopo aver attivato la modalità test, la filigrana «Modalità test» resta sul desktop. Non riattivare Secure Boot mentre il driver è installato.',
    },
    uninstall: {
      title: 'Disinstalla e ripristina Windows',
      text: 'Fai doppio clic su {{2-卸载恢复.cmd}} nella cartella NetPicker. Interrompe NetPicker, rimuove il driver e i servizi di filtro, elimina il certificato di test e disattiva la modalità test. Riavvia Windows e, se vuoi, riattiva Secure Boot nel BIOS. I file di regole salvati in {{C:\\ProgramData\\NetPicker}} vengono conservati.',
    },
    req: {
      eyebrow: 'Requisiti',
      title: 'Requisiti di sistema',
      rows: [
        { k: 'Sistema operativo', v: 'Windows 10 22H2 o Windows 11, 64 bit (verificati entrambi; altre versioni e ARM64 non testati)' },
        { k: 'Processore', v: 'Processore x64' },
        { k: 'Autorizzazioni', v: 'Account amministratore con UAC' },
        { k: 'Avvio e firma', v: 'Secure Boot disattivato; modalità test di Windows (testsigning) attiva' },
        { k: 'Disco', v: 'Circa 180 MB per la cartella estratta, in un percorso fisso' },
        { k: 'Python', v: 'Non necessario per gli utenti finali: app e helper sono inclusi' },
      ],
      note: 'Preferisci compilare dai sorgenti? I requisiti per sviluppatori sono nella guida.',
    },
    cta: {
      title: 'Installato? Impara a instradare e bloccare le app.',
      lead: 'La guida copre le modalità di routing, i gruppi di processi correlati, il monitoraggio, i file di dati e la disinstallazione.',
    },
  },

  guide: {
    seo: {
      title: 'Guida a NetPicker — Routing per applicazione e blocco app su Windows',
      description:
        'Come usare NetPicker su Windows: collega le app a un adattatore di rete con WFP, blocca Internet a un’app, comprendi le modalità rigorosa e compatibile, i file di dati e i limiti noti.',
      keywords:
        'guida NetPicker, tutorial routing per applicazione Windows, collegare applicazione ad adattatore di rete, bloccare Internet app Windows, guida alternativa ForceBindIP, routing diviso WFP',
    },
    hero: {
      eyebrow: 'Guida',
      title: 'Routing per applicazione e blocco, passo dopo passo',
      lead:
        'Dal primo avvio ai comportamenti avanzati: come NetPicker instrada il traffico, come agiscono le regole, dove sono salvati i dati e cosa aspettarsi dalla build di test.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'Come funziona NetPicker',
        paragraphs: [
          'NetPicker è composto da due parti: un’interfaccia desktop Qt Quick e un driver kernel di Windows Filtering Platform (WFP) con un piccolo servizio helper. Quando aggiungi un’app a un adattatore di destinazione o alla lista di blocco, le regole vengono unite, inviate al driver e hanno effetto immediato.',
          'Il routing diviso usa callback di reindirizzamento WFP su {{ALE_BIND_REDIRECT}} e {{ALE_CONNECT_REDIRECT}}, più una guardia {{ALE_AUTH_CONNECT}}. I flussi UDP e TCP vengono collegati all’indirizzo dell’adattatore di destinazione e le app bloccate vengono fermate prima di creare qualsiasi connessione. Non sono coinvolti server proxy, tunnel loopback o driver di cattura pacchetti.',
        ],
        bullets: [
          'Adattatore di destinazione irraggiungibile, disattivato o senza l’indirizzo IPv4/IPv6 richiesto? Le app collegate vengono bloccate invece di uscire sulla rotta predefinita.',
          'Un watchdog controlla la disponibilità dell’adattatore circa ogni 0,18 secondi e segue i cambi di indirizzo IP. I vecchi socket sull’indirizzo precedente restano bloccati finché l’app non si riconnette.',
        ],
      },
      {
        id: 'split-routing',
        title: 'Routing diviso: collega le app a un adattatore',
        paragraphs: [
          'Usa il routing diviso quando un’app deve usare un collegamento specifico mentre il resto del sistema mantiene la rotta predefinita, per esempio un gioco su tethering USB mentre il browser resta in Wi-Fi.',
        ],
        steps: [
          {
            title: 'Seleziona l’adattatore di destinazione',
            desc: 'Nella parte alta della pagina «Routing per applicazione» scegli l’adattatore (Wi-Fi, Ethernet, tethering USB e altri). La scheda mostra indirizzo, velocità in tempo reale, curva di 60 secondi e traffico cumulativo.',
          },
          {
            title: 'Aggiungi un’applicazione',
            desc: 'Trascina un {{.exe}} o un {{.lnk}} sulla scheda delle app collegate oppure usa il pulsante di aggiunta. Il selettore elenca app installate e in esecuzione con ricerca e filtri Tutte / In esecuzione / Installate; Sfoglia apre la finestra di dialogo nativa di Windows. I collegamenti vengono risolti nell’eseguibile reale.',
          },
          {
            title: 'Controlla i processi correlati',
            desc: 'NetPicker analizza la cartella di installazione del prodotto (fino a uno o due livelli sopra se necessario) e aggiunge eseguibili correlati come programmi di aggiornamento e helper, fino a otto in totale. Le righe sono raggruppate in una pillola «N correlati»: fai clic per espandere o agisci su una singola riga correlata.',
          },
          {
            title: 'Scegli la modalità rigorosa o compatibile',
            desc: 'La modalità rigorosa (predefinita) riscrive i binding wildcard e unicast espliciti, necessaria per le app UDP come giochi e messenger. La compatibile riscrive solo i binding wildcard; i binding espliciti non di destinazione vengono gestiti in fail-closed invece di ricadere indietro.',
          },
          {
            title: 'Riavvia le app dopo aver cambiato le regole',
            desc: 'Le nuove regole sono subito attive, ma i socket creati prima della modifica richiedono un riavvio completo dell’app. Nel frattempo la modalità rigorosa blocca i vecchi indirizzi sorgente invece di lasciarli trapelare dall’adattatore predefinito.',
          },
        ],
        note: 'La lista delle app collegate mostra solo quelle associate all’adattatore selezionato. Le app collegate ad altri adattatori vengono nascoste con un contatore nel sottotitolo della scheda; cambiare adattatore non sposta i collegamenti esistenti.',
      },
      {
        id: 'app-blocking',
        title: 'Bloccare Internet a un’app',
        paragraphs: [
          'La pagina «Blocco app» taglia completamente la rete a un’applicazione: utile per giochi che distraggono, launcher, strumenti pieni di telemetria o per provare come si comporta un’app offline.',
        ],
        bullets: [
          'Sposta un’app dalla lista locale alla lista di blocco, oppure aggiungi qualsiasi {{.exe}} o {{.lnk}} sfogliando manualmente o trascinando e rilasciando.',
          'Ogni app bloccata diventa una regola rigorosa senza destinazione. I flussi TCP/UDP esistenti vengono interrotti con {{FwpsFlowAbort0}} e le nuove connessioni sono rifiutate in {{ALE_AUTH_CONNECT}}.',
          'I processi correlati vengono raggruppati automaticamente e mostrati come pillola «N correlati»; trascina indietro l’app principale per ripristinare l’intero gruppo, oppure ripristina una singola riga correlata.',
          'Componenti condivisi come {{winget.exe}} o {{WindowsPackageManagerServer.exe}} possono influire su altre app che li usano: espandi il gruppo e ripristina solo quella riga se necessario.',
          'Se la stessa app è sia instradata sia bloccata, vince il blocco. Sbloccandola, la regola di routing esistente torna attiva.',
          'La lista viene salvata in {{blocked_apps.json}} e ripristinata al successivo avvio di NetPicker.',
        ],
      },
      {
        id: 'monitoring',
        title: 'Monitoraggio del traffico e totali cumulativi',
        paragraphs: [
          'La scheda dell’adattatore mostra velocità di upload e download in tempo reale, un grafico a 60 secondi e i byte cumulati dall’inizio del monitoraggio. I totali restano tra un riavvio e l’altro in {{traffic_stats.json}} e possono essere azzerati dalla scheda senza influire su regole o velocità in tempo reale.',
        ],
        bullets: [
          'La velocità per app usa TCP ESTATS a livello amministratore e copre solo connessioni TCP IPv4. Connessioni solo UDP, solo IPv6 o inattive possono mostrare 0 B/s anche se il routing funziona.',
          'La velocità dell’adattatore e i totali provengono dai contatori di interfaccia di sistema.',
          'La scheda delle connessioni attive elenca i socket delle app collegate con indirizzo locale, indirizzo remoto e stato.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: 'Tray, avvio automatico e lingua',
        paragraphs: [
          'Per impostazione predefinita, chiudere la finestra di NetPicker la riduce nella tray di sistema, così le regole continuano a funzionare. Fai clic sinistro o doppio clic sull’icona della tray per riaprire la finestra; con il clic destro puoi Mostra finestra o Esci e rilascia le regole. Se l’opzione di riduzione è disattivata, alla chiusura viene chiesta conferma e l’app esce.',
        ],
        bullets: [
          'Uscire cancella le regole kernel attive ma conserva {{rules.json}}, {{blocked_apps.json}} e {{settings.json}}, ripristinati al lancio successivo.',
          'Attivare «Avvia con Windows» crea l’attività di accesso con privilegi elevati {{NetPickerAutostart}}, che avvia NetPicker ridotto nella tray.',
          'La lingua dell’interfaccia si cambia subito tra cinese semplificato, inglese, giapponese, tedesco, francese, spagnolo, italiano e coreano nelle impostazioni ed è salvata in {{settings.json}}.',
        ],
      },
      {
        id: 'data-files',
        title: 'File di dati e backup',
        paragraphs: [
          'NetPicker salva la configurazione in {{C:\\ProgramData\\NetPicker}}. Copia i file JSON per eseguire il backup o migrare le regole; il driver mantiene per conto proprio un blocco di regole persistente in {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}}.',
        ],
        table: {
          headers: ['Percorso', 'Scopo'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', 'Regole di routing diviso, indirizzi degli adattatori di destinazione, modalità e gruppi correlati'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', 'App bloccate e gruppi di processi correlati'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', 'Preferenze di tray, avvio automatico e lingua dell’interfaccia'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', 'Byte cumulativi di upload e download per adattatore'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', 'Cache delle icone delle applicazioni estratte'],
          ],
        },
      },
      {
        id: 'limitations',
        title: 'Limiti noti e compatibilità',
        paragraphs: ['NetPicker è un’anteprima tecnica. Leggi questi limiti prima di affidargli lavoro importante.'],
        bullets: [
          'Driver firmato in test: Secure Boot deve essere disattivato e la modalità test di Windows attiva. Non adatto a computer sensibili, condivisi o gestiti dall’azienda.',
          'Budget di regole condiviso: routing diviso e app bloccate condividono fino a 512 regole kernel; anche i processi correlati consumano spazio. Quando lo spazio finisce, l’app principale viene mantenuta e compare un avviso.',
          'La corrispondenza dell’identità dei pacchetti UWP / AppContainer non è ancora implementata; le app UWP potrebbero non essere instradabili né bloccabili.',
          'La velocità per app è limitata a TCP ESTATS IPv4; le velocità per app UDP e IPv6 possono mostrare 0 B/s.',
          'Verificato solo su Windows 10 22H2 e Windows 11 x64. Altre versioni di Windows e ARM64 non sono testate.',
          'Gli anti-cheat o i processi protetti possono rifiutarsi di funzionare insieme a un driver firmato in test (per esempio giochi che richiedono Secure Boot).',
          'Il collegamento si applica alle nuove connessioni; i flussi UDP creati prima della regola richiedono un riavvio dell’app per essere riscritti.',
        ],
      },
      {
        id: 'from-source',
        title: 'Eseguire e compilare dai sorgenti',
        paragraphs: [
          'Gli sviluppatori possono eseguire NetPicker dai sorgenti con Python 3.12 x64, PySide6 6.12, psutil e pywin32. Il driver e il servizio helper si compilano con Windows SDK/WDK e Visual Studio Build Tools; i passaggi completi sono nella documentazione del repository.',
        ],
        bullets: [
          'Clona il repository: {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          'Installa le dipendenze con {{pip install -r requirements.txt}} e avvia l’app con {{python netpicker_main.py}}.',
          'Usa {{python netpicker_main.py --demo}} per esplorare l’interfaccia senza toccare il driver WFP.',
          'I dettagli di packaging e compilazione del driver sono nel README, in {{docs/wfp-poc0-build.md}} e {{packaging/NetPicker.spec}}.',
        ],
      },
    ],
    cta: {
      title: 'Pronto a provare NetPicker?',
      lead: 'Scarica il pacchetto di test o sfoglia il codice sorgente su GitHub.',
    },
  },

  faq: {
    seo: {
      title: 'FAQ NetPicker — Driver firmato in test, sicurezza, installazione e limiti',
      description:
        'Risposte su NetPicker: perché serve Secure Boot disattivato e la modalità test, sicurezza, disinstallazione, versioni di Windows e app supportate, limiti delle regole, file di dati e risoluzione dei problemi.',
      keywords:
        'FAQ NetPicker, NetPicker Secure Boot, driver firmato in test, assistenza routing per applicazione Windows, FAQ alternativa ForceBindIP, disinstallare NetPicker',
    },
    hero: {
      eyebrow: 'FAQ',
      title: 'Domande frequenti',
      lead: 'Risposte dirette su driver firmato in test, installazione, comportamento del routing, limiti e risoluzione dei problemi.',
    },
    items: [
      {
        q: 'Che cosa fa esattamente NetPicker?',
        a: 'NetPicker collega app Windows scelte a un adattatore di rete specifico tramite un driver kernel WFP, oppure blocca del tutto il loro accesso a Internet. Le altre applicazioni continuano a usare il routing normale di Windows.',
      },
      {
        q: 'NetPicker è gratuito e open source?',
        a: 'Sì. NetPicker è distribuito con licenza MIT. Codice sorgente, note di progetto e release sono su GitHub all’indirizzo 1378059546/NetPicker-Windows-Per-App-Router.',
      },
      {
        q: 'Perché serve Secure Boot disattivato e la modalità test di Windows?',
        a: 'Il driver kernel è firmato con un certificato di test locale, non con una firma considerata attendibile da Microsoft. Windows carica i driver firmati in test solo se Secure Boot è disattivato e la modalità test (testsigning) è attiva. Una versione di produzione richiederebbe un certificato di firma del codice EV e attestazione/firma WHQL Microsoft; la filigrana «Modalità test» sul desktop è un effetto collaterale normale.',
      },
      {
        q: 'È sicuro installarlo sul mio PC principale?',
        a: 'Solo se comprendi il compromesso: disattivare Secure Boot e attivare la modalità test abbassa la sicurezza all’avvio e i permessi IOCTL del driver proof-of-concept sono ancora relativamente permissivi. Installalo su una macchina tua e di cui ti fidi, non su sistemi condivisi, gestiti dall’azienda o sensibili. Se BitLocker è attivo, esegui il backup della chiave di ripristino o sospendi la protezione prima di modificare le impostazioni di avvio.',
      },
      {
        q: 'Come disinstallo NetPicker e ripristino il sistema?',
        a: 'Esegui {{2-卸载恢复.cmd}} nella cartella NetPicker e riavvia quando richiesto. Lo script arresta l’app, rimuove driver e servizi helper, elimina il certificato di test e disattiva la modalità test. Poi puoi riattivare Secure Boot nel BIOS. I file di regole in {{C:\\ProgramData\\NetPicker}} restano; elimina manualmente quella cartella per una rimozione completa.',
      },
      {
        q: 'Quali versioni di Windows e app sono supportate?',
        a: 'Windows 10 22H2 e Windows 11, 64 bit, con privilegi di amministratore: le configurazioni verificate finora. Altre versioni di Windows e ARM64 non sono testate. Si possono aggiungere app Win32 classiche avviate da un .exe (giochi, browser, messenger, launcher, programmi di aggiornamento) e i collegamenti .lnk vengono risolti nell’eseguibile di destinazione. App UWP / AppContainer, processi protetti e anti-cheat che rifiutano driver firmati in test possono non funzionare.',
      },
      {
        q: 'Perché un’app usa ancora la vecchia rotta dopo aver cambiato adattatore o modalità?',
        a: 'Windows sceglie l’interfaccia in uscita quando un socket si connette. Le regole modificate dopo si applicano alle nuove connessioni, quindi chiudi completamente l’app e riaprirla. Fino ad allora la guardia kernel blocca i socket sul vecchio indirizzo sorgente invece di lasciarli ricadere sull’adattatore predefinito.',
      },
      {
        q: 'Che succede se l’adattatore di destinazione si disconnette o cambia indirizzo IP?',
        a: 'Le app collegate vengono bloccate in fail-closed: non ricadono mai sull’adattatore predefinito. Un watchdog gira circa ogni 0,18 secondi, segue lo stato dell’adattatore e il nuovo IP primario e ripristina il traffico quando l’adattatore torna raggiungibile. Riavvia l’app per spostare le connessioni esistenti sul nuovo IP.',
      },
      {
        q: 'A cosa serve raggruppare i processi correlati?',
        a: 'Quando aggiungi un’app, NetPicker analizza la sua cartella di installazione (e fino a due livelli superiori se serve) cercando eseguibili helper come programmi di aggiornamento o componenti dei gestori di pacchetti, fino a otto. Si uniscono in un gruppo così un launcher e i suoi helper condividono una rotta o un blocco. Puoi espandere il gruppo e rimuovere o ripristinare singolarmente un processo correlato. Componenti condivisi come winget.exe possono influire su altre app che li usano.',
      },
      {
        q: 'Perché un’app mostra 0 B/s pur essendo chiaramente online?',
        a: 'La misura della velocità per app si basa su Windows TCP ESTATS e copre solo connessioni TCP IPv4. App solo UDP, solo IPv6, inattive o non ancora collegate possono mostrare 0 B/s anche se il routing è attivo. Il grafico e i totali a livello di adattatore riflettono sempre il traffico complessivo dell’interfaccia.',
      },
      {
        q: 'Quante regole posso creare e dove sono salvati i dati?',
        a: 'Routing diviso e app bloccate condividono un limite di 512 regole kernel e ogni processo correlato occupa uno slot. Regole, app bloccate, impostazioni e totali di traffico sono salvati come file JSON in {{C:\\ProgramData\\NetPicker}}. NetPicker non ha account cloud e non invia alcuna telemetria.',
      },
      {
        q: 'Ho bisogno di Python o di un runtime?',
        a: 'No. Il pacchetto scaricabile contiene un NetPicker.exe autonomo, il driver, il servizio helper e gli script di installazione. Python e PySide6 servono solo per eseguire o compilare dai sorgenti.',
      },
      {
        q: 'L’antivirus o SmartScreen mi hanno avvisato: è normale?',
        a: 'I driver kernel firmati in test e le app confezionate in file singolo attivano spesso avvisi di reputazione. Verifica lo zip con lo SHA-256 pubblicato e scarica solo dal repository GitHub ufficiale. Aggiungi la cartella estratta alla lista di attendibilità dell’antivirus; non disattivare la protezione in tempo reale per tutto il sistema.',
      },
      {
        q: 'Installare NetPicker compromette altre app o la mia VPN?',
        a: 'Le app non collegate non sono interessate dalle regole di routing. Bloccare un’app può influire anche sui processi del suo gruppo correlato e una VPN o un proxy che modifica il routing può interagire con la scelta dell’adattatore. Esci da NetPicker dalla tray in qualsiasi momento per rilasciare tutte le regole.',
      },
    ],
    more: {
      title: 'Ancora bloccato o hai trovato un bug?',
      text: 'Cerca le segnalazioni esistenti o apri una nuova issue con la tua versione di Windows, quella di NetPicker e i dettagli da {{%TEMP%\\netpicker-qml.log}}.',
      link: 'Apri una issue su GitHub',
    },
  },
};
