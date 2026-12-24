export default {
  meta: { name: 'Deutsch', short: 'DE', htmlLang: 'de', ogLocale: 'de_DE' },

  common: {
    skip: 'Zum Hauptinhalt springen',
    nav: { home: 'Übersicht', download: 'Download', guide: 'Anleitung', faq: 'FAQ', github: 'GitHub-Repository' },
    actions: {
      download: 'Für Windows herunterladen',
      downloadShort: 'Herunterladen',
      guide: 'Anleitung lesen',
      source: 'Quellcode ansehen',
      release: 'Versionshinweise',
      backHome: 'Zurück zur Übersicht',
    },
    footer: {
      blurb: 'Kernel-basiertes app-genaues Split-Routing und Internet-Sperre für Windows 10 und 11.',
      product: 'Produkt',
      resources: 'Ressourcen',
      project: 'Projekt',
      links: {
        releases: 'Releases',
        readme: 'Dokumentation',
        issues: 'Fehler melden',
        license: 'MIT-Lizenz',
        source: 'Quellcode',
        compat: 'WFP-Kompatibilitätshinweise',
      },
      disclaimer:
        'NetPicker ist Open-Source-Software unter der MIT-Lizenz. Der aktuelle Kernel-Treiber ist test-signiert und nur für persönliche Tests gedacht; lesen Sie vor der Installation die Sicherheitshinweise.',
      rights: '© 2026 NetPicker-Mitwirkende.',
    },
    ui: {
      menu: 'Menü öffnen',
      close: 'Menü schließen',
      toc: 'Auf dieser Seite',
      copy: 'Kopieren',
      copied: 'Kopiert',
      version: 'Version',
      testBadge: 'Test-signiert',
      language: 'Sprache',
      newTab: 'Öffnet in neuem Tab',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — App-genaues Split-Routing & Internet-Sperre für Windows',
      description:
        'Open-Source-WFP-Kernel-Treiber, der jede Windows-App an den gewählten Netzwerkadapter bindet – oder ihr Internet komplett sperrt. Fail-closed, ohne Proxy, MIT-lizenziert.',
      keywords:
        'NetPicker, app-genaues Routing Windows, Split-Routing pro App, ForceBindIP Alternative, App-Internet sperren Windows, WFP Kernel-Treiber, App an Netzwerkadapter binden, Split-Tunneling',
    },
    hero: {
      badge: 'Open Source · MIT · v0.1.0-test',
      title: 'Wählen Sie den Netzwerkadapter für jede App.',
      accent: 'Oder kappen Sie ihr Internet komplett.',
      lead:
        'NetPicker bindet jede Anwendung über einen Windows Filtering Platform (WFP)-Kernel-Treiber an den von Ihnen gewählten Adapter. Geht dieser Adapter offline, werden gebundene Apps fail-closed blockiert – sie fallen nie stillschweigend auf die Standardroute zurück.',
      note: 'Test-signierter Treiber · Windows 10 22H2 / 11 x64 · Erfordert deaktiviertes Secure Boot und Windows-Testmodus',
      chips: ['Split-Routing pro App', 'App-Blocker per Klick', 'TCP & UDP · IPv4 & IPv6'],
      visual: {
        alt: 'Dunkle NetPicker-Desktop-Oberfläche mit Apps, die an Ethernet 2 gebunden sind, Live-Geschwindigkeiten und Datenverkehr pro Adapter',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Fail-closed',
        blocked: '2 Apps blockiert',
      },
    },
    stats: [
      { value: '512', label: 'gemeinsame Kernel-Regeln für Routing und Sperren' },
      { value: '8', label: 'verknüpfte Prozesse pro App gruppiert' },
      { value: '0.18s', label: 'Watchdog-Intervall nach Adapter- oder IP-Wechsel' },
      { value: 'MIT', label: 'frei und quelloffen' },
    ],
    problem: {
      eyebrow: 'Warum NetPicker',
      title: 'Ihre Standardroute sollte nicht für Sie entscheiden.',
      lead:
        'Laptop, Doppel-Breitband und USB-Tethering bedeuten heute zwei Netze gleichzeitig. Windows leitet alles über das Standard-Gateway – und die meisten Tools lösen nur einen Teil des Problems.',
      points: [
        {
          title: 'Zwei Netze, ein Standard-Gateway',
          desc: 'Arbeitsverkehr, ein Spiel und ein Download nehmen alle denselben Weg, wenn die App nicht mitspielt. Windows hat keinen einfachen Adapter-Schalter pro App.',
        },
        {
          title: 'Proxys erreichen nur kooperative Apps',
          desc: 'Viele Spiele, Messenger und Updater ignorieren System-Proxys und SOCKS-Einstellungen. Ein Proxy fügt zudem einen weiteren Hop und eine weitere Fehlerquelle hinzu.',
        },
        {
          title: 'Naives Binden leckt bei Ausfall',
          desc: 'Fällt ein Adapter aus, können Tools, die nur Socket-Aufrufe abfangen, auf die Standardschnittstelle zurückfallen. NetPicker bleibt fail-closed – blockiert, nie geleakt.',
        },
      ],
    },
    features: {
      eyebrow: 'Funktionen',
      title: 'Routing und Sperren, durchgesetzt im Kernel',
      lead:
        'Kein Proxy, kein Loopback-Tunnel, kein Polling zur Durchsetzung der Regeln. NetPicker arbeitet auf der Windows Filtering Platform, unterhalb der Anwendungen selbst.',
      items: [
        {
          icon: 'route',
          title: 'Split-Routing auf Kernel-Ebene',
          desc: '{{ALE_BIND_REDIRECT}} und {{ALE_CONNECT_REDIRECT}} schreiben Flow-Bindungen und TCP-Verbindungen im Kernel um. Der strenge Modus behandelt auch UDP-Apps, die sich selbst an einen lokalen Adapter binden.',
        },
        {
          icon: 'shield',
          title: 'Fail-closed bei Adapterausfall',
          desc: 'Adapter offline, deaktiviert oder ohne eine Adressfamilie? Nur gebundene Apps werden blockiert – sie nutzen den Zieladapter oder gar nichts. Ungebundene Apps laufen weiter.',
        },
        {
          icon: 'block',
          title: 'Internet-Sperre per Klick',
          desc: 'Legen Sie eine App auf die Sperrliste, um ihr Internet komplett zu kappen. Strenge Regeln mit null Zielen und {{FwpsFlowAbort0}} brechen bestehende TCP/UDP-Flows ab und blockieren neue.',
        },
        {
          icon: 'layers',
          title: 'Verknüpfte Prozesse automatisch gruppiert',
          desc: 'Updater, Helfer und Paketmanager-Komponenten aus demselben Installationsordner (bis zu 8) schließen sich zu einer Gruppe zusammen. Einklappen, als Gruppe verschieben oder einen Prozess einzeln behandeln.',
        },
        {
          icon: 'chart',
          title: 'Live-Datenverkehr und Verbindungen',
          desc: 'Geschwindigkeit pro App, Adapter-Durchsatz mit 60-Sekunden-Diagramm, aktive Sockets und Adapter-Summen, die Neustarts überdauern.',
        },
        {
          icon: 'sliders',
          title: 'Streng, kompatibel und tray-tauglich',
          desc: 'Modus pro Regel zwischen streng und kompatibel wechseln, ins System-Tray schließen, mit Windows starten – Oberfläche auf vereinfachtem Chinesisch, Englisch, Japanisch, Deutsch, Französisch, Spanisch, Italienisch oder Koreanisch.',
        },
      ],
    },
    how: {
      eyebrow: 'So funktioniert es',
      title: 'Von der Installation zur ersten Regel in Minuten',
      steps: [
        {
          title: 'Zieladapter wählen',
          desc: 'WLAN, Ethernet, USB-Tethering vom Smartphone oder eine andere NIC wählen. NetPicker verfolgt ihre Adressfamilien und die primäre IP bei Änderungen.',
        },
        {
          title: 'Apps zum Routen hinzufügen',
          desc: '.exe oder Verknüpfung hineinziehen oder laufende und installierte Apps im integrierten Auswahlfenster wählen. Verknüpfte Prozesse werden automatisch ergänzt.',
        },
        {
          title: 'Regeln sofort aktiv',
          desc: 'Jede App wird sofort an den gewählten Adapter gebunden. Bestehende Sockets übernehmen geänderte Regeln erst nach einem App-Neustart – und lecken bis dahin nicht über die Standardroute.',
        },
        {
          title: 'Ins Tray schließen, geschützt bleiben',
          desc: 'NetPicker im System-Tray ausblenden und Regeln weiterlaufen lassen. Jederzeit beenden, um alle Kernel-Regeln freizugeben und die Konfiguration zu behalten.',
        },
      ],
    },
    screens: {
      eyebrow: 'Screenshots',
      title: 'Eine fokussierte dunkle Konsole für Ihre Routen',
      lead: 'Alles Nötige steckt in drei Ansichten: Split-Routing, App-Sperre und Einstellungen.',
      items: [
        {
          key: 'split',
          title: 'Split-Routing pro App',
          caption: 'An den gewählten Adapter gebundene Apps mit Modus, Live-Geschwindigkeiten, Adapter-Summen und aktiven Verbindungen.',
        },
        {
          key: 'picker',
          title: 'Anwendungen hinzufügen',
          caption: 'Installierte und laufende Apps durchsuchen, mehrere auswählen oder beliebige .exe-/.lnk-Dateien suchen.',
        },
        {
          key: 'block',
          title: 'App-Internetsperre',
          caption: 'Apps auf die Sperrliste verschieben, um bestehende Verbindungen abzubrechen und neue sofort zu stoppen.',
        },
      ],
      languageNote:
        'Die Screenshots zeigen die Oberfläche auf Englisch, vereinfachtem Chinesisch oder Japanisch, sofern verfügbar. Die App-Oberfläche unterstützt acht Sprachen: vereinfachtes Chinesisch, Englisch, Japanisch, Deutsch, Französisch, Spanisch, Italienisch und Koreanisch.',
    },
    compare: {
      eyebrow: 'Vergleich',
      title: 'Eine moderne Alternative zu ForceBindIP',
      lead:
        'ForceBindIP hat das Binden pro App unter Windows populär gemacht. NetPicker ist für Dual-Stack-Windows 10 und 11 gebaut – mit Durchsetzung im Kernel, automatischer Prozessgruppierung und App-Blocker.',
      cols: ['Funktion', 'NetPicker', 'ForceBindIP', 'Proxy / App-VPN'],
      rows: [
        { label: 'Wo Regeln durchgesetzt werden', np: 'WFP-Kernel-Treiber', fb: 'DLL-Injection im User-Mode', proxy: 'Anwendungs- oder Proxy-Ebene' },
        { label: 'TCP- und UDP-Apps', np: 'Beides, im Kernel umgeschrieben', fb: 'Hängt von der App ab', proxy: 'Nur Proxy-fähige Apps' },
        { label: 'IPv4 und IPv6', np: 'Beides unterstützt', fb: 'Kein Schwerpunkt', proxy: 'Je nach Produkt verschieden' },
        { label: 'Wenn der gewählte Adapter ausfällt', np: 'Fail-closed – gebundene Apps blockiert', fb: 'Keine Fail-closed-Garantie', proxy: 'Meist fail-open' },
        { label: 'Internet einer App sperren', np: 'Integriert, bricht offene Flows ab', fb: 'Nicht enthalten', proxy: 'Anderes Ziel' },
        { label: 'Verknüpfte Prozesse', np: 'Automatisch gruppiert, bis zu 8', fb: 'Jeden Pfad manuell hinzufügen', proxy: 'Pro App, falls unterstützt' },
        { label: 'Lizenz und Quellcode', np: 'MIT, vollständig quelloffen', fb: 'Freeware, Closed Source', proxy: 'Meist proprietär' },
      ],
      note:
        'Der Vergleich gibt dokumentiertes Verhalten und öffentliche Informationen zu ForceBindIP Stand Dezember 2026 wieder. Proxy- und VPN-Verhalten variiert je nach Produkt.',
    },
    safety: {
      title: 'Ein test-signierter Treiber – kennen Sie die Kompromisse',
      body:
        'Der Kernel-Treiber von NetPicker ist mit einem lokalen Testzertifikat signiert, nicht von Microsoft. Windows lädt ihn nur bei deaktiviertem Secure Boot und aktiviertem Testmodus. Das verändert die Sicherheitslage Ihres PCs spürbar – installieren Sie ihn nur auf einem Rechner, der Ihnen gehört und dem Sie vertrauen.',
      points: [
        'Secure Boot muss deaktiviert und der Windows-Testmodus aktiviert sein; auf dem Desktop erscheint der Hinweis „Testmodus“.',
        'Nicht für gemeinsam genutzte, firmenverwaltete oder sensible Geräte geeignet, ebenso wenig für BitLocker-Setups, bei denen ein Neustart unpraktisch ist.',
        'Technische Vorschau: UWP-Apps werden noch nicht unterstützt, und der Treiber ist nicht WHQL-signiert.',
      ],
      link: 'Sicherheits-FAQ lesen',
    },
    cta: {
      title: 'Übernehmen Sie die Kontrolle über jede Route.',
      lead: 'Test-Build herunterladen, die erste App in Minuten binden und die Anleitung lesen, wenn Sie tiefer einsteigen möchten.',
      note: 'Frei und quelloffen unter der MIT-Lizenz · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'NetPicker v0.1.0-test herunterladen — Per-App-Router & Blocker für Windows',
      description:
        'NetPicker-Testpaket für Windows 10/11 x64 herunterladen: WFP-Kernel-Treiber, Desktop-App, Installer und Deinstaller. 173 MiB, MIT-lizenziert. SHA-256 und Anforderungen prüfen.',
      keywords:
        'NetPicker Download, ForceBindIP Alternative Download, Per-App Routing Windows Download, Split-Routing Software, App Internet sperren Windows, WFP Treiber Download',
    },
    hero: {
      eyebrow: 'Download',
      title: 'NetPicker für Windows herunterladen',
      lead:
        'Das aktuelle Test-Build enthält alles Nötige – kein Python, keine Laufzeit, kein Setup-Assistent. Ordner entpacken, Installationsskript starten und einmal neu starten.',
    },
    card: {
      tag: 'Aktuelles Build · Test-signiert',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '21. Dezember 2026',
      description:
        'Vollständiges portables Paket: die NetPicker-Desktop-App, WFP-Kernel-Treiber und Testzertifikat, Hilfsdienst, Installations- und Deinstallationsskripte sowie Benutzeranleitungen.',
      primary: '.zip herunterladen · 173 MiB',
      secondary: 'Auf GitHub Releases ansehen',
      hashLabel: 'SHA-256',
      details: [
        { k: 'Version', v: 'v0.1.0-test' },
        { k: 'Dateigröße', v: '181.726.909 Bytes (173 MiB)' },
        { k: 'Plattform', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: 'Lizenz', v: 'MIT' },
        { k: 'Veröffentlicht', v: '21. Dez. 2026' },
        { k: 'Quell-Commit', v: 'e277870' },
      ],
      checksumLink: 'SHA256SUMS.txt auf GitHub',
      sourceLink: 'Quellcode auf GitHub ansehen',
      warning:
        'Test-signierter Treiber: Die Installation erfordert das Deaktivieren von Secure Boot und das Aktivieren des Windows-Testmodus. Lesen Sie vor Download oder Installation die Anforderungen und Sicherheitshinweise.',
    },
    checksum: {
      title: 'Download überprüfen',
      text: 'Vergleichen Sie den SHA-256-Hash der heruntergeladenen ZIP mit dem untenstehenden Wert oder mit der SHA256SUMS.txt des Releases. In PowerShell ausführen:',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: 'Vor der Installation',
      items: [
        'Windows 10 22H2 oder Windows 11, 64 Bit, mit Administratorkonto.',
        'Secure Boot im BIOS/UEFI deaktiviert – sonst lädt Windows den test-signierten Treiber nicht.',
        'Bei BitLocker oder Geräteverschlüsselung: Wiederherstellungsschlüssel sichern oder Schutz zuerst aussetzen. Änderungen an den Starteinstellungen können danach fragen.',
        'Ein Rechner, der Ihnen gehört und dem Sie vertrauen – kein gemeinsam genutztes, firmenverwaltetes oder sensibles Gerät.',
        'Virenscanner können den Test-Treiber oder die Single-File-App melden. Vertrauen Sie dem entpackten Ordner, statt den Virenschutz abzuschalten.',
      ],
    },
    install: {
      eyebrow: 'Installation',
      title: 'In fünf Schritten installiert',
      steps: [
        {
          title: 'Gesamten Ordner entpacken',
          desc: 'Entpacken Sie NetPicker-friend-test.zip an einen festen Ort wie {{D:\\NetPicker}}. Alle Dateien zusammen lassen; nicht nur {{NetPicker.exe}} kopieren.',
        },
        {
          title: 'Secure Boot deaktivieren',
          desc: 'Neu starten und ins BIOS/UEFI gehen (meist F2, Entf, F10 oder Esc). Unter Security oder Boot Secure Boot auf Disabled stellen, speichern und zurück in Windows starten.',
        },
        {
          title: '{{1-安装测试版.cmd}} ausführen',
          desc: 'Doppelklicken Sie auf das erste Skript und bestätigen Sie die UAC-Abfrage. Es vertraut dem Testzertifikat, aktiviert den Windows-Testmodus und bietet einen Neustart an.',
        },
        {
          title: 'Neu starten und erneut ausführen',
          desc: 'Nach dem Neustart erneut auf {{1-安装测试版.cmd}} doppelklicken. Das Skript registriert und startet Treiber und Hilfsdienst und öffnet dann NetPicker.',
        },
        {
          title: 'Erste Apps hinzufügen',
          desc: 'Zieladapter wählen, eine App hinzufügen und prüfen, dass ihr Verkehr über den gewählten Adapter läuft. Der Hinweis „Testmodus“ auf dem Desktop ist erwartet.',
        },
      ],
      note: 'Nach Aktivierung des Testmodus bleibt der Hinweis „Testmodus“ auf dem Desktop sichtbar. Secure Boot nicht wieder aktivieren, solange der Treiber installiert ist.',
    },
    uninstall: {
      title: 'Deinstallieren und Windows wiederherstellen',
      text: 'Doppelklicken Sie im NetPicker-Ordner auf {{2-卸载恢复.cmd}}. Das Skript beendet NetPicker, entfernt Treiber und Filterdienste, löscht das Testzertifikat und schaltet den Testmodus aus. Danach Windows neu starten und optional Secure Boot im BIOS wieder aktivieren. Gespeicherte Regeldateien unter {{C:\\ProgramData\\NetPicker}} bleiben erhalten.',
    },
    req: {
      eyebrow: 'Anforderungen',
      title: 'Systemanforderungen',
      rows: [
        { k: 'Betriebssystem', v: 'Windows 10 22H2 oder Windows 11, 64 Bit (beide geprüft; andere Versionen und ARM64 ungetestet)' },
        { k: 'Prozessor', v: 'x64-Prozessor' },
        { k: 'Berechtigungen', v: 'Administratorkonto mit UAC' },
        { k: 'Start und Signatur', v: 'Secure Boot deaktiviert; Windows-Testmodus (testsigning) aktiviert' },
        { k: 'Speicherplatz', v: 'Rund 180 MB für den entpackten Ordner, an einem festen Pfad' },
        { k: 'Python', v: 'Für Endnutzer nicht nötig – App und Hilfsprogramme sind enthalten' },
      ],
      note: 'Lieber aus dem Quellcode bauen? Die Entwickleranforderungen stehen in der Anleitung.',
    },
    cta: {
      title: 'Installiert? Lernen Sie, Apps zu routen und zu sperren.',
      lead: 'Die Anleitung deckt Routing-Modi, Gruppen verknüpfter Prozesse, Überwachung, Datendateien und Deinstallation ab.',
    },
  },

  guide: {
    seo: {
      title: 'NetPicker-Anleitung — Per-App-Routing & App-Blocker unter Windows',
      description:
        'NetPicker unter Windows nutzen: Apps per WFP an einen Netzwerkadapter binden, Internet einer App sperren, strenge und kompatible Modi, Datendateien und bekannte Grenzen.',
      keywords:
        'NetPicker Anleitung, Per-App-Routing Windows Tutorial, App an Netzwerkadapter binden, App Internet sperren Windows, ForceBindIP Alternative Anleitung, WFP Split-Routing',
    },
    hero: {
      eyebrow: 'Anleitung',
      title: 'Per-App-Routing und Sperren, Schritt für Schritt',
      lead:
        'Vom ersten Start bis zum fortgeschrittenen Verhalten: wie NetPicker Verkehr routet, wie Regeln wirken, wo Daten liegen und was das Test-Build erwartet.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'So funktioniert NetPicker',
        paragraphs: [
          'NetPicker besteht aus zwei Teilen: einer Qt-Quick-Desktop-Oberfläche und einem WFP-Kernel-Treiber (Windows Filtering Platform) mit einem kleinen Hilfsdienst. Wenn Sie eine App einem Zieladapter oder der Sperrliste hinzufügen, werden die Regeln zusammengeführt, an den Treiber übergeben und sofort wirksam.',
          'Split-Routing nutzt WFP-Redirect-Callouts bei {{ALE_BIND_REDIRECT}} und {{ALE_CONNECT_REDIRECT}} sowie einen {{ALE_AUTH_CONNECT}}-Guard. UDP- und TCP-Flows werden an die Adresse des Zieladapters gebunden; gesperrte Apps werden gestoppt, bevor eine Verbindung entsteht. Es ist kein Proxy-Server, Loopback-Tunnel oder Paket-Capture-Treiber beteiligt.',
        ],
        bullets: [
          'Zieladapter nicht erreichbar, deaktiviert oder ohne die nötige IPv4/IPv6-Adresse? Gebundene Apps werden blockiert, statt über die Standardroute zu gehen.',
          'Ein Watchdog prüft die Adapterverfügbarkeit etwa alle 0,18 Sekunden und folgt einer geänderten IP-Adresse. Alte Sockets auf der bisherigen Adresse bleiben blockiert, bis die App sich neu verbindet.',
        ],
      },
      {
        id: 'split-routing',
        title: 'Split-Routing: Apps an einen Adapter binden',
        paragraphs: [
          'Nutzen Sie Split-Routing, wenn eine App einen bestimmten Uplink verwenden soll, während der Rest des Systems auf der Standardroute bleibt – etwa ein Spiel über USB-Tethering, während der Browser im WLAN bleibt.',
        ],
        steps: [
          {
            title: 'Zieladapter auswählen',
            desc: 'Wählen Sie oben auf der Seite „Per-App-Routing“ den Adapter (WLAN, Ethernet, USB-Tethering und weitere werden aufgeführt). Die Karte zeigt Adresse, Live-Geschwindigkeit, 60-Sekunden-Kurve und Summendatenverkehr.',
          },
          {
            title: 'Anwendung hinzufügen',
            desc: 'Ziehen Sie eine {{.exe}} oder {{.lnk}} auf die Karte der gebundenen Apps oder nutzen Sie die Schaltfläche zum Hinzufügen. Die Auswahl listet installierte und laufende Apps mit Suche und den Filtern Alle / Laufend / Installiert; „Durchsuchen“ öffnet den nativen Windows-Dateidialog. Verknüpfungen werden zur echten ausführbaren Datei aufgelöst.',
          },
          {
            title: 'Verknüpfte Prozesse prüfen',
            desc: 'NetPicker durchsucht das Installationsverzeichnis des Produkts (bei Bedarf bis zu ein oder zwei Ebenen höher) und ergänzt verknüpfte Programme wie Updater und Helfer – bis zu acht insgesamt. Die Zeilen werden unter einer „N verknüpft“-Plakette zusammengefasst – klicken zum Aufklappen oder bearbeiten Sie eine einzelne Zeile.',
          },
          {
            title: 'Strengen oder kompatiblen Modus wählen',
            desc: 'Streng (Standard) schreibt Wildcard- und explizite Unicast-Bindungen um – nötig für UDP-Apps wie Spiele und Messenger. Kompatibel schreibt nur Wildcard-Bindungen um; explizite Nicht-Ziel-Bindungen werden fail-closed behandelt statt zurückzufallen.',
          },
          {
            title: 'Apps nach Regeländerungen neu starten',
            desc: 'Neue Regeln sind sofort aktiv, aber vor der Änderung erstellte Sockets brauchen einen vollständigen App-Neustart. Bis dahin blockiert der strenge Modus alte Quelladressen, statt sie über den Standardadapter lecken zu lassen.',
          },
        ],
        note: 'Die Liste der gebundenen Apps zeigt nur Apps am gerade gewählten Adapter. Apps an anderen Adaptern werden ausgeblendet und im Karten-Untertitel gezählt; ein Adapterwechsel verschiebt bestehende Bindungen nicht.',
      },
      {
        id: 'app-blocking',
        title: 'Internet einer App sperren',
        paragraphs: [
          'Die Seite „App-Sperre“ kappt ein Programm komplett vom Netz – nützlich für ablenkende Spiele, Launcher, telemetrielastige Tools oder zum Testen, wie sich eine App offline verhält.',
        ],
        bullets: [
          'Verschieben Sie eine App aus der lokalen Liste in die Sperrliste oder fügen Sie per Durchsuchen oder Drag & Drop beliebige {{.exe}} oder {{.lnk}} hinzu.',
          'Jede gesperrte App wird zu einer strengen Regel mit null Zielen. Bestehende TCP/UDP-Flows werden mit {{FwpsFlowAbort0}} abgebrochen, neue Verbindungen bei {{ALE_AUTH_CONNECT}} abgelehnt.',
          'Verknüpfte Prozesse werden automatisch gruppiert und als „N verknüpft“-Plakette angezeigt; ziehen Sie die Haupt-App zurück, um die ganze Gruppe wiederherzustellen, oder stellen Sie eine einzelne verknüpfte Zeile separat wieder her.',
          'Gemeinsam genutzte Komponenten wie {{winget.exe}} oder {{WindowsPackageManagerServer.exe}} können andere Apps betreffen, die sie nutzen – klappen Sie die Gruppe auf und stellen Sie nur diese Zeile wieder her.',
          'Ist dieselbe App sowohl geroutet als auch gesperrt, gewinnt die Sperre. Nach dem Entsperren wird die bestehende Routing-Regel wieder aktiv.',
          'Die Liste wird in {{blocked_apps.json}} gespeichert und beim nächsten Start von NetPicker wiederhergestellt.',
        ],
      },
      {
        id: 'monitoring',
        title: 'Verkehrsüberwachung und Summenwerte',
        paragraphs: [
          'Die Adapterkarte zeigt Live-Upload- und Download-Geschwindigkeit, ein 60-Sekunden-Diagramm und die kumulierten Bytes seit Start der Erfassung. Die Summen überdauern Neustarts in {{traffic_stats.json}} und lassen sich auf der Karte zurücksetzen, ohne Regeln oder Live-Geschwindigkeiten zu beeinflussen.',
        ],
        bullets: [
          'Die Geschwindigkeit pro App nutzt TCP ESTATS mit Administratorrechten und erfasst nur IPv4-TCP-Verbindungen. Reine UDP-, reine IPv6- oder Leerlaufverbindungen zeigen eventuell 0 B/s, obwohl das Routing funktioniert.',
          'Adapter-Geschwindigkeit und Summen stammen aus den System-Schnittstellenzählern.',
          'Die Karte „Aktive Verbindungen“ listet aktive Sockets gebundener Apps mit lokaler Adresse, Remote-Adresse und Status.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: 'Tray, Autostart und Sprache',
        paragraphs: [
          'Standardmäßig wird das NetPicker-Fenster beim Schließen in den System-Tray minimiert, sodass Regeln weiterlaufen. Linksklick oder Doppelklick auf das Tray-Symbol öffnet das Fenster wieder; Rechtsklick bietet „Fenster anzeigen“ oder „Beenden und Regeln freigeben“. Ist die Minimierungsoption aus, fragt das Schließen nach und beendet die App.',
        ],
        bullets: [
          'Beenden löscht aktive Kernel-Regeln, behält aber {{rules.json}}, {{blocked_apps.json}} und {{settings.json}}, sodass der nächste Start sie wiederherstellt.',
          '„Mit Windows starten“ legt die erhöhte Anmeldeaufgabe {{NetPickerAutostart}} an, die NetPicker minimiert im Tray startet.',
          'Die Oberflächensprache lässt sich in den Einstellungen sofort zwischen vereinfachtem Chinesisch, Englisch, Japanisch, Deutsch, Französisch, Spanisch, Italienisch und Koreanisch wechseln und wird in {{settings.json}} gespeichert.',
        ],
      },
      {
        id: 'data-files',
        title: 'Datendateien und Backup',
        paragraphs: [
          'NetPicker speichert seine Konfiguration unter {{C:\\ProgramData\\NetPicker}}. Kopieren Sie die JSON-Dateien für Backup oder Umzug Ihrer Regeln; der Treiber hält selbst einen persistenten Regel-Blob unter {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}}.',
        ],
        table: {
          headers: ['Pfad', 'Zweck'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', 'Split-Routing-Regeln, Zieladapter-Adressen, Modi und verknüpfte Gruppen'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', 'Gesperrte Apps und Gruppen verknüpfter Prozesse'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', 'Tray-, Autostart- und Spracheinstellungen'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', 'Kumulierte Upload- und Download-Bytes pro Adapter'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', 'Cache der extrahierten App-Symbole'],
          ],
        },
      },
      {
        id: 'limitations',
        title: 'Bekannte Grenzen und Kompatibilität',
        paragraphs: ['NetPicker ist eine technische Vorschau. Lesen Sie diese Grenzen, bevor Sie sich bei wichtigen Aufgaben darauf verlassen.'],
        bullets: [
          'Test-signierter Treiber: Secure Boot muss aus und der Windows-Testmodus an sein. Nicht für sensible, gemeinsam genutzte oder firmenverwaltete Rechner geeignet.',
          'Gemeinsames Regelbudget: Split-Routing und gesperrte Apps teilen sich bis zu 512 Kernel-Regeln; verknüpfte Prozesse zählen mit. Geht der Platz aus, bleibt die Haupt-App erhalten und eine Warnung erscheint.',
          'UWP-/AppContainer-Paketidentitäten werden noch nicht abgeglichen; UWP-Apps sind eventuell nicht rout- oder sperrbar.',
          'Geschwindigkeit pro App ist auf IPv4-TCP-ESTATS beschränkt; UDP- und IPv6-Raten pro App können 0 B/s anzeigen.',
          'Nur unter Windows 10 22H2 und Windows 11 x64 geprüft. Andere Windows-Versionen und ARM64 sind ungetestet.',
          'Anti-Cheat oder geschützte Prozesse können den Betrieb neben einem test-signierten Treiber verweigern (etwa Spiele, die Secure Boot verlangen).',
          'Bindungen gelten für neue Verbindungen; bestehende UDP-Flows von vor der Regel brauchen einen App-Neustart, um umgeschrieben zu werden.',
        ],
      },
      {
        id: 'from-source',
        title: 'Aus dem Quellcode ausführen und bauen',
        paragraphs: [
          'Entwickler können NetPicker mit Python 3.12 x64, PySide6 6.12, psutil und pywin32 aus dem Quellcode starten. Treiber und Hilfsdienst werden mit Windows SDK/WDK und Visual Studio Build Tools gebaut; die vollständigen Schritte stehen in der Repository-Dokumentation.',
        ],
        bullets: [
          'Repository klonen: {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          'Abhängigkeiten mit {{pip install -r requirements.txt}} installieren und die App mit {{python netpicker_main.py}} starten.',
          'Mit {{python netpicker_main.py --demo}} die Oberfläche erkunden, ohne den WFP-Treiber anzufassen.',
          'Details zu Packaging und Treiber-Build stehen im README, in {{docs/wfp-poc0-build.md}} und {{packaging/NetPicker.spec}}.',
        ],
      },
    ],
    cta: {
      title: 'Bereit für NetPicker?',
      lead: 'Laden Sie das Testpaket herunter oder durchstöbern Sie den Quellcode auf GitHub.',
    },
  },

  faq: {
    seo: {
      title: 'NetPicker-FAQ — Test-signierter Treiber, Sicherheit, Installation & Grenzen',
      description:
        'Antworten zu NetPicker: warum Secure Boot aus und Testmodus an sein muss, Sicherheit, Deinstallation, unterstützte Windows-Versionen und Apps, Regelgrenzen, Datendateien und Fehlerbehebung.',
      keywords:
        'NetPicker FAQ, NetPicker Secure Boot, test-signierter Treiber, Per-App-Routing Windows Hilfe, ForceBindIP Alternative FAQ, NetPicker deinstallieren',
    },
    hero: {
      eyebrow: 'FAQ',
      title: 'Häufig gestellte Fragen',
      lead: 'Klare Antworten zum test-signierten Treiber, zur Installation, zum Routing-Verhalten, zu Grenzen und zur Fehlerbehebung.',
    },
    items: [
      {
        q: 'Was genau macht NetPicker?',
        a: 'NetPicker bindet ausgewählte Windows-Anwendungen über einen WFP-Kernel-Treiber an einen bestimmten Netzwerkadapter oder sperrt ihren Internetzugriff komplett. Andere Anwendungen nutzen weiterhin das normale Routing von Windows.',
      },
      {
        q: 'Ist NetPicker kostenlos und quelloffen?',
        a: 'Ja. NetPicker steht unter der MIT-Lizenz. Quellcode, Designnotizen und Releases finden Sie auf GitHub unter 1378059546/NetPicker-Windows-Per-App-Router.',
      },
      {
        q: 'Warum braucht es Secure Boot aus und den Windows-Testmodus?',
        a: 'Der Kernel-Treiber ist mit einem lokalen Testzertifikat signiert und nicht mit einer von Microsoft vertrauenswürdigen Signatur. Windows lädt test-signierte Treiber nur, wenn Secure Boot deaktiviert und der Testmodus (testsigning) aktiviert ist. Ein Produktions-Release bräuchte ein EV-Code-Signing-Zertifikat sowie Microsoft-Attestierung/WHQL-Signatur; der Desktop-Hinweis „Testmodus“ ist ein normaler Nebeneffekt.',
      },
      {
        q: 'Ist die Installation auf meinem Haupt-PC sicher?',
        a: 'Nur wenn Sie den Kompromiss verstehen: Secure Boot zu deaktivieren und den Testmodus zu aktivieren senkt die Sicherheitsbasis beim Start, und die IOCTL-Berechtigungen des Proof-of-Concept-Treibers sind noch relativ weitreichend. Installieren Sie NetPicker nur auf einem Rechner, der Ihnen gehört und dem Sie vertrauen – nicht auf gemeinsam genutzten, firmenverwalteten oder sensiblen Systemen. Bei aktivem BitLocker den Wiederherstellungsschlüssel sichern oder den Schutz vor dem Ändern der Starteinstellungen aussetzen.',
      },
      {
        q: 'Wie deinstalliere ich NetPicker und stelle das System wieder her?',
        a: 'Führen Sie {{2-卸载恢复.cmd}} im NetPicker-Ordner aus und starten Sie auf Aufforderung neu. Das Skript beendet die App, entfernt Treiber und Hilfsdienste, löscht das Testzertifikat und schaltet den Testmodus aus. Danach können Sie Secure Boot im BIOS wieder aktivieren. Regeldateien unter {{C:\\ProgramData\\NetPicker}} bleiben erhalten; löschen Sie diesen Ordner für eine saubere Entfernung manuell.',
      },
      {
        q: 'Welche Windows-Versionen und Apps werden unterstützt?',
        a: 'Windows 10 22H2 und Windows 11, 64 Bit, mit Administratorrechten – die bisher geprüften Konfigurationen. Andere Windows-Versionen und ARM64 sind ungetestet. Klassische Win32-Apps, die per .exe gestartet werden (Spiele, Browser, Messenger, Launcher, Updater), lassen sich hinzufügen; .lnk-Verknüpfungen werden zur Ziel-Exe aufgelöst. UWP-/AppContainer-Apps, geschützte Prozesse und Anti-Cheat, das test-signierte Treiber ablehnt, funktionieren eventuell nicht.',
      },
      {
        q: 'Warum nutzt eine App nach Wechsel von Adapter oder Modus noch die alte Route?',
        a: 'Windows wählt die ausgehende Schnittstelle beim Verbinden eines Sockets. Danach geänderte Regeln gelten für neue Verbindungen – beenden Sie die App vollständig und starten Sie sie neu. Bis dahin blockiert der Kernel-Guard Sockets auf der alten Quelladresse, statt sie auf den Standardadapter zurückfallen zu lassen.',
      },
      {
        q: 'Was passiert, wenn der Zieladapter getrennt wird oder sich die IP-Adresse ändert?',
        a: 'Gebundene Apps werden fail-closed blockiert – sie fallen nie auf den Standardadapter zurück. Ein Watchdog läuft etwa alle 0,18 Sekunden, verfolgt den Adapterstatus und folgt einer neuen primären IP; sobald der Adapter wieder erreichbar ist, wird der Verkehr wiederhergestellt. Starten Sie die App neu, um bestehende Verbindungen auf die neue IP umzuziehen.',
      },
      {
        q: 'Was bewirkt die Gruppierung verknüpfter Prozesse?',
        a: 'Beim Hinzufügen einer App durchsucht NetPicker ihr Installationsverzeichnis (bei Bedarf bis zu zwei übergeordnete Ebenen) nach ausführbaren Helfern wie Updatern oder Paketmanager-Komponenten – bis zu acht. Sie schließen sich als Gruppe zusammen, sodass Launcher und Helfer eine Route oder Sperre teilen. Sie können die Gruppe aufklappen und einzelne verknüpfte Prozesse entfernen oder wiederherstellen. Gemeinsame Komponenten wie winget.exe können andere Apps betreffen, die sie nutzen.',
      },
      {
        q: 'Warum zeigt eine App 0 B/s, obwohl sie eindeutig online ist?',
        a: 'Die Geschwindigkeitsmessung pro App stützt sich auf Windows TCP ESTATS und erfasst nur IPv4-TCP-Verbindungen. Reine UDP-, reine IPv6-, Leerlauf- oder noch nicht verbundene Apps können 0 B/s anzeigen, obwohl das Routing aktiv ist. Diagramm und Summen auf Adapterebene spiegeln stets den gesamten Schnittstellenverkehr wider.',
      },
      {
        q: 'Wie viele Regeln kann ich anlegen, und wo liegen meine Daten?',
        a: 'Split-Routing und gesperrte Apps teilen sich ein Limit von 512 Kernel-Regeln; jeder verknüpfte Prozess belegt einen Platz. Regeln, gesperrte Apps, Einstellungen und Verkehrssummen liegen als JSON-Dateien in {{C:\\ProgramData\\NetPicker}}. NetPicker hat kein Cloud-Konto und sendet keine Telemetrie.',
      },
      {
        q: 'Brauche ich Python oder eine Laufzeitumgebung?',
        a: 'Nein. Das herunterladbare Paket enthält eine eigenständige NetPicker.exe, den Treiber, den Hilfsdienst und Installationsskripte. Python und PySide6 benötigen Sie nur zum Ausführen oder Bauen aus dem Quellcode.',
      },
      {
        q: 'Virenscanner oder SmartScreen haben gewarnt – ist das zu erwarten?',
        a: 'Test-signierte Kernel-Treiber und Single-File-Apps lösen oft Reputationswarnungen aus. Prüfen Sie die ZIP anhand der veröffentlichten SHA-256 und laden Sie nur aus dem offiziellen GitHub-Repository. Fügen Sie den entpackten Ordner der Vertrauensliste Ihres Virenscanners hinzu; schalten Sie den Echtzeitschutz nicht systemweit ab.',
      },
      {
        q: 'Bricht die Installation von NetPicker andere Apps oder mein VPN?',
        a: 'Ungebundene Apps sind von Routing-Regeln nicht betroffen. Das Sperren einer App kann auch Prozesse ihrer verknüpften Gruppe betreffen, und ein VPN oder Proxy, das Routing ändert, kann mit der Adapterauswahl interagieren. Beenden Sie NetPicker jederzeit über das Tray, um alle Regeln freizugeben.',
      },
    ],
    more: {
      title: 'Weiterhin Probleme oder einen Fehler gefunden?',
      text: 'Durchsuchen Sie bestehende Meldungen oder öffnen Sie ein neues Issue mit Ihrer Windows-Version, NetPicker-Version und Angaben aus {{%TEMP%\\netpicker-qml.log}}.',
      link: 'Issue auf GitHub öffnen',
    },
  },
};
