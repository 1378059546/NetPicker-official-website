export default {
  meta: { name: 'Français', short: 'FR', htmlLang: 'fr', ogLocale: 'fr_FR' },

  common: {
    skip: 'Aller au contenu principal',
    nav: { home: 'Présentation', download: 'Téléchargement', guide: 'Guide', faq: 'FAQ', github: 'Dépôt GitHub' },
    actions: {
      download: 'Télécharger pour Windows',
      downloadShort: 'Télécharger',
      guide: 'Lire le guide',
      source: 'Voir le code source',
      release: 'Notes de version',
      backHome: 'Retour à la présentation',
    },
    footer: {
      blurb: 'Routage fractionné et blocage d’Internet par application, au niveau du noyau, pour Windows 10 et 11.',
      product: 'Produit',
      resources: 'Ressources',
      project: 'Projet',
      links: {
        releases: 'Versions',
        readme: 'Documentation',
        issues: 'Suivi des anomalies',
        license: 'Licence MIT',
        source: 'Code source',
        compat: 'Notes de compatibilité WFP',
      },
      disclaimer:
        'NetPicker est un logiciel open source sous licence MIT. Le pilote noyau actuel est signé en test et destiné uniquement à des essais personnels ; lisez les consignes de sécurité avant l’installation.',
      rights: '© 2026 Contributeurs de NetPicker.',
    },
    ui: {
      menu: 'Ouvrir le menu',
      close: 'Fermer le menu',
      toc: 'Sur cette page',
      copy: 'Copier',
      copied: 'Copié',
      version: 'Version',
      testBadge: 'Signé en test',
      language: 'Langue',
      newTab: 'S’ouvre dans un nouvel onglet',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Routage par application et blocage d’Internet pour Windows',
      description:
        'Pilote noyau WFP libre qui relie chaque application Windows à l’adaptateur réseau de votre choix — ou coupe totalement son accès Internet. À échec fermé (fail-closed), sans proxy, sous licence MIT.',
      keywords:
        'NetPicker, routage par application Windows, routage fractionné par app, alternative à ForceBindIP, bloquer Internet application Windows, pilote noyau WFP, lier application à une carte réseau, split tunneling',
    },
    hero: {
      badge: 'Open source · MIT · v0.1.0-test',
      title: 'Choisissez la carte réseau de chaque application.',
      accent: 'Ou coupez-lui Internet complètement.',
      lead:
        'NetPicker utilise un pilote noyau Windows Filtering Platform (WFP) pour lier chaque application à l’adaptateur de votre choix. Si cet adaptateur passe hors ligne, les applications liées sont bloquées à échec fermé (fail-closed) — elles ne basculent jamais silencieusement vers la route par défaut.',
      note: 'Pilote signé en test · Windows 10 22H2 / 11 x64 · Nécessite Secure Boot désactivé et le mode Test de Windows',
      chips: ['Routage fractionné par app', 'Blocage d’app en un clic', 'TCP & UDP · IPv4 & IPv6'],
      visual: {
        alt: 'Interface sombre de NetPicker montrant des applications liées à Ethernet 2, avec débits en direct et trafic par adaptateur',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Échec fermé',
        blocked: '2 apps bloquées',
      },
    },
    stats: [
      { value: '512', label: 'règles noyau partagées pour le routage et le blocage' },
      { value: '8', label: 'processus associés regroupés par application' },
      { value: '0.18s', label: 'intervalle du chien de garde après changement de carte ou d’IP' },
      { value: 'MIT', label: 'gratuit et open source' },
    ],
    problem: {
      eyebrow: 'Pourquoi NetPicker',
      title: 'Votre route par défaut ne devrait pas décider à votre place.',
      lead:
        'Portables, double accès Internet, partage de connexion USB : deux réseaux à la fois sont devenus la norme. Le routage Windows standard envoie tout vers la passerelle par défaut — et la plupart des outils ne règlent qu’une partie du problème.',
      points: [
        {
          title: 'Deux réseaux, une seule passerelle par défaut',
          desc: 'Travail, jeu et téléchargement empruntent le même chemin, sauf si l’application coopère. Windows n’offre pas de simple commutateur d’adaptateur par application.',
        },
        {
          title: 'Les proxys ne couvrent que les apps coopératives',
          desc: 'Beaucoup de jeux, de messageries et d’outils de mise à jour ignorent les proxys système et SOCKS. Un proxy ajoute en plus un saut et un point de défaillance supplémentaires.',
        },
        {
          title: 'Une liaison naïve fuit en cas de panne',
          desc: 'Quand un adaptateur tombe, les outils qui ne font que détourner les appels de socket peuvent retomber sur l’interface par défaut. NetPicker reste à échec fermé — bloqué, jamais exposé.',
        },
      ],
    },
    features: {
      eyebrow: 'Fonctionnalités',
      title: 'Routage et blocage appliqués dans le noyau',
      lead:
        'Pas de proxy, pas de tunnel loopback, pas d’interrogation pour faire respecter les règles. NetPicker agit au niveau de la plateforme de filtrage Windows, sous les applications elles-mêmes.',
      items: [
        {
          icon: 'route',
          title: 'Routage fractionné au niveau du noyau',
          desc: '{{ALE_BIND_REDIRECT}} et {{ALE_CONNECT_REDIRECT}} réécrivent dans le noyau les liaisons de flux et les connexions TCP. Le mode strict gère aussi les applications UDP qui se lient elles-mêmes à une carte locale.',
        },
        {
          icon: 'shield',
          title: 'Échec fermé quand la carte tombe',
          desc: 'Carte hors ligne, désactivée ou sans une famille d’adresses ? Seules les applications liées sont bloquées — elles utilisent la carte cible ou rien du tout. Les applications non liées continuent de fonctionner.',
        },
        {
          icon: 'block',
          title: 'Blocage d’Internet en un clic',
          desc: 'Placez une application dans la liste de blocage pour couper entièrement son accès Internet. Des règles strictes à cible nulle et {{FwpsFlowAbort0}} interrompent les flux TCP/UDP existants et bloquent les nouveaux.',
        },
        {
          icon: 'layers',
          title: 'Processus associés regroupés automatiquement',
          desc: 'Programmes de mise à jour, assistants et composants de gestionnaire de paquets du même dossier d’installation (jusqu’à 8) forment un groupe. Repliez-les, déplacez le groupe entier ou agissez sur un seul processus.',
        },
        {
          icon: 'chart',
          title: 'Trafic et connexions en direct',
          desc: 'Débits par application, débit de la carte avec courbe sur 60 secondes, sockets actives et totaux par adaptateur conservés entre les redémarrages.',
        },
        {
          icon: 'sliders',
          title: 'Strict, compatible et prêt pour la zone de notification',
          desc: 'Basculez chaque règle entre mode strict et compatible, réduisez dans la barre d’état système, démarrez avec Windows et utilisez l’interface en chinois simplifié, anglais, japonais, allemand, français, espagnol, italien ou coréen.',
        },
      ],
    },
    how: {
      eyebrow: 'Fonctionnement',
      title: 'De l’installation à la première règle en quelques minutes',
      steps: [
        {
          title: 'Choisir la carte cible',
          desc: 'Sélectionnez le Wi-Fi, l’Ethernet, un partage de connexion USB ou une autre carte. NetPicker suit ses familles d’adresses et son IP principale lorsqu’elles changent.',
        },
        {
          title: 'Ajouter les applications à router',
          desc: 'Glissez un .exe ou un raccourci, ou choisissez des applications en cours d’exécution et installées dans le sélecteur intégré. Les processus associés sont ajoutés automatiquement.',
        },
        {
          title: 'Les règles prennent effet immédiatement',
          desc: 'Chaque application est liée sans attendre à la carte choisie. Les sockets existantes ont besoin d’un redémarrage de l’application pour appliquer les nouvelles règles — et ne fuient jamais par la route par défaut entre-temps.',
        },
        {
          title: 'Réduire dans la zone de notification, rester protégé',
          desc: 'Masquez NetPicker dans la barre d’état système et laissez les règles actives. Quittez à tout moment pour libérer toutes les règles noyau tout en conservant votre configuration.',
        },
      ],
    },
    screens: {
      eyebrow: 'Captures d’écran',
      title: 'Une console sombre et épurée pour vos routes',
      lead: 'Tout l’essentiel tient en trois écrans : routage fractionné, blocage d’applications et paramètres.',
      items: [
        {
          key: 'split',
          title: 'Routage fractionné par application',
          caption: 'Applications liées à l’adaptateur sélectionné, avec mode, débits en direct, totaux de la carte et connexions actives.',
        },
        {
          key: 'picker',
          title: 'Ajouter des applications',
          caption: 'Recherchez les applications installées et en cours d’exécution, sélectionnez-en plusieurs ou parcourez vos fichiers .exe / .lnk.',
        },
        {
          key: 'block',
          title: 'Blocage d’Internet par application',
          caption: 'Déplacez des applications vers la liste de blocage pour interrompre les connexions existantes et stopper immédiatement les nouvelles.',
        },
      ],
      languageNote:
        'Les captures montrent l’interface en anglais, en chinois simplifié ou en japonais selon leur disponibilité. L’interface de l’application prend en charge huit langues : chinois simplifié, anglais, japonais, allemand, français, espagnol, italien et coréen.',
    },
    compare: {
      eyebrow: 'Comparaison',
      title: 'Une alternative moderne à ForceBindIP',
      lead:
        'ForceBindIP a ouvert la voie à la liaison par application sous Windows. NetPicker est conçu pour Windows 10 et 11 en double pile, avec application dans le noyau, regroupement automatique des processus et blocage d’applications.',
      cols: ['Capacité', 'NetPicker', 'ForceBindIP', 'Proxy / VPN par application'],
      rows: [
        { label: 'Où les règles s’appliquent', np: 'Pilote noyau WFP', fb: 'Injection DLL en mode utilisateur', proxy: 'Couche applicative ou proxy' },
        { label: 'Applications TCP et UDP', np: 'Les deux, réécrits dans le noyau', fb: 'Selon l’application', proxy: 'Applications compatibles proxy uniquement' },
        { label: 'IPv4 et IPv6', np: 'Pris en charge tous les deux', fb: 'Pas une priorité', proxy: 'Variable selon le produit' },
        { label: 'Si la carte choisie tombe', np: 'Échec fermé — applications liées bloquées', fb: 'Aucune garantie d’échec fermé', proxy: 'Généralement échec ouvert' },
        { label: 'Bloquer l’accès Internet d’une app', np: 'Intégré, interrompt les flux ouverts', fb: 'Non inclus', proxy: 'Objectif différent' },
        { label: 'Processus associés', np: 'Regroupés automatiquement, jusqu’à 8', fb: 'Ajouter chaque chemin manuellement', proxy: 'Par application, si pris en charge' },
        { label: 'Licence et code source', np: 'MIT, entièrement open source', fb: 'Gratuiciel, code fermé', proxy: 'Majoritairement propriétaire' },
      ],
      note:
        'La comparaison reflète le comportement documenté et les informations publiques sur ForceBindIP à la date de décembre 2026. Le comportement des proxys et VPN varie selon le produit.',
    },
    safety: {
      title: 'Un pilote signé en test — comprenez d’abord les compromis',
      body:
        'Le pilote noyau de NetPicker est signé par un certificat de test local, et non par Microsoft. Windows ne le charge que si Secure Boot est désactivé et le mode Test activé. Cela modifie réellement la sécurité de votre PC : n’installez-le que sur une machine qui vous appartient et en laquelle vous avez confiance.',
      points: [
        'Secure Boot doit être désactivé et le mode Test de Windows activé ; un filigrane « Mode test » apparaît sur le bureau.',
        'Déconseillé sur les machines partagées, gérées par une entreprise ou sensibles, ainsi que sur les configurations BitLocker où un redémarrage est peu pratique.',
        'Aperçu technique : les applications UWP ne sont pas encore prises en charge et le pilote n’est pas signé WHQL.',
      ],
      link: 'Lire la FAQ sécurité',
    },
    cta: {
      title: 'Prenez le contrôle de chaque route.',
      lead: 'Téléchargez la version de test, liez votre première application en quelques minutes et consultez le guide pour aller plus loin.',
      note: 'Gratuit et open source sous licence MIT · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'Télécharger NetPicker v0.1.0-test — Routeur et bloqueur par application pour Windows',
      description:
        'Téléchargez le paquet de test NetPicker pour Windows 10/11 x64 : pilote noyau WFP, application de bureau, installateur et désinstallateur. 173 MiB, licence MIT. Vérifiez le SHA-256 et les prérequis.',
      keywords:
        'téléchargement NetPicker, alternative ForceBindIP téléchargement, routage par application Windows, logiciel routage fractionné, bloquer Internet application Windows, pilote WFP',
    },
    hero: {
      eyebrow: 'Téléchargement',
      title: 'Télécharger NetPicker pour Windows',
      lead:
        'La dernière version de test contient tout ce qu’il faut — pas de Python, pas de runtime, pas d’assistant d’installation. Décompressez le dossier, exécutez le script d’installation et redémarrez une fois.',
    },
    card: {
      tag: 'Dernière version · Signée en test',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '21 décembre 2026',
      description:
        'Paquet portable complet : l’application NetPicker, le pilote noyau WFP et son certificat de test, le service auxiliaire, les scripts d’installation et de désinstallation, et les guides utilisateur.',
      primary: 'Télécharger le .zip · 173 MiB',
      secondary: 'Voir sur GitHub Releases',
      hashLabel: 'SHA-256',
      details: [
        { k: 'Version', v: 'v0.1.0-test' },
        { k: 'Taille du fichier', v: '181 726 909 octets (173 MiB)' },
        { k: 'Plateforme', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: 'Licence', v: 'MIT' },
        { k: 'Publié le', v: '21 déc. 2026' },
        { k: 'Commit source', v: 'e277870' },
      ],
      checksumLink: 'SHA256SUMS.txt sur GitHub',
      sourceLink: 'Parcourir le code source sur GitHub',
      warning:
        'Pilote signé en test : l’installation exige de désactiver Secure Boot et d’activer le mode Test de Windows. Lisez les prérequis et les consignes de sécurité avant de télécharger ou d’installer.',
    },
    checksum: {
      title: 'Vérifier le téléchargement',
      text: 'Comparez le hachage SHA-256 du zip téléchargé avec la valeur ci-dessous ou avec le fichier SHA256SUMS.txt de la version. Exécutez ceci dans PowerShell :',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: 'Avant d’installer',
      items: [
        'Windows 10 22H2 ou Windows 11, 64 bits, avec un compte administrateur.',
        'Secure Boot désactivé dans le BIOS/UEFI — sinon Windows ne chargera pas le pilote signé en test.',
        'BitLocker ou chiffrement de l’appareil : sauvegardez votre clé de récupération ou suspendez la protection au préalable. Modifier les paramètres de démarrage peut la demander.',
        'Un ordinateur qui vous appartient et en lequel vous avez confiance — pas une machine partagée, gérée par une entreprise ou sensible.',
        'Un antivirus peut signaler le pilote de test ou l’application en fichier unique. Faites confiance au dossier décompressé plutôt que de désactiver votre antivirus.',
      ],
    },
    install: {
      eyebrow: 'Installation',
      title: 'Installer en cinq étapes',
      steps: [
        {
          title: 'Décompresser le dossier complet',
          desc: 'Décompressez NetPicker-friend-test.zip dans un emplacement fixe comme {{D:\\NetPicker}}. Gardez tous les fichiers ensemble ; ne copiez pas seulement {{NetPicker.exe}}.',
        },
        {
          title: 'Désactiver Secure Boot',
          desc: 'Redémarrez et entrez dans le BIOS/UEFI (généralement F2, Suppr, F10 ou Échap). Dans Security ou Boot, réglez Secure Boot sur Disabled, enregistrez puis redémarrez sous Windows.',
        },
        {
          title: 'Exécuter {{1-安装测试版.cmd}}',
          desc: 'Double-cliquez sur le premier script et acceptez l’invite UAC. Il approuve le certificat de test, active le mode Test de Windows et propose de redémarrer.',
        },
        {
          title: 'Redémarrer puis relancer',
          desc: 'Après le redémarrage, double-cliquez de nouveau sur {{1-安装测试版.cmd}}. Il enregistre et démarre le pilote et le service auxiliaire, puis ouvre NetPicker.',
        },
        {
          title: 'Ajouter vos premières applications',
          desc: 'Choisissez une carte cible, ajoutez une application et vérifiez que son trafic passe par la carte choisie. Le filigrane « Mode test » sur le bureau est normal.',
        },
      ],
      note: 'Une fois le mode Test activé, le filigrane « Mode test » reste sur le bureau. Ne réactivez pas Secure Boot tant que le pilote est installé.',
    },
    uninstall: {
      title: 'Désinstaller et restaurer Windows',
      text: 'Double-cliquez sur {{2-卸载恢复.cmd}} dans le dossier NetPicker. Le script arrête NetPicker, supprime le pilote et les services de filtrage, efface le certificat de test et désactive le mode Test. Redémarrez Windows, puis réactivez éventuellement Secure Boot dans le BIOS. Les fichiers de règles enregistrés dans {{C:\\ProgramData\\NetPicker}} sont conservés.',
    },
    req: {
      eyebrow: 'Prérequis',
      title: 'Configuration requise',
      rows: [
        { k: 'Système d’exploitation', v: 'Windows 10 22H2 ou Windows 11, 64 bits (vérifié sur les deux ; autres versions et ARM64 non testés)' },
        { k: 'Processeur', v: 'Processeur x64' },
        { k: 'Autorisations', v: 'Compte administrateur avec UAC' },
        { k: 'Démarrage et signature', v: 'Secure Boot désactivé ; mode Test de Windows (testsigning) activé' },
        { k: 'Disque', v: 'Environ 180 Mo pour le dossier décompressé, placé à un chemin fixe' },
        { k: 'Python', v: 'Inutile pour les utilisateurs finaux — l’application et les assistants sont fournis' },
      ],
      note: 'Vous préférez compiler depuis les sources ? Les prérequis développeur figurent dans le guide.',
    },
    cta: {
      title: 'Installé ? Apprenez à router et bloquer vos applications.',
      lead: 'Le guide couvre les modes de routage, les groupes de processus associés, la surveillance, les fichiers de données et la désinstallation.',
    },
  },

  guide: {
    seo: {
      title: 'Guide NetPicker — Routage par application et blocage d’apps sous Windows',
      description:
        'Utiliser NetPicker sous Windows : lier des applications à une carte réseau avec WFP, bloquer Internet pour une application, comprendre les modes strict et compatible, les fichiers de données et les limites connues.',
      keywords:
        'guide NetPicker, tutoriel routage par application Windows, lier application carte réseau, bloquer Internet application Windows, guide alternative ForceBindIP, routage fractionné WFP',
    },
    hero: {
      eyebrow: 'Guide',
      title: 'Routage par application et blocage, étape par étape',
      lead:
        'Du premier lancement aux comportements avancés : comment NetPicker route le trafic, comment les règles agissent, où sont stockées les données et à quoi s’attendre avec la version de test.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'Comment fonctionne NetPicker',
        paragraphs: [
          'NetPicker comporte deux parties : une interface de bureau Qt Quick et un pilote noyau Windows Filtering Platform (WFP) accompagné d’un petit service auxiliaire. Lorsque vous ajoutez une application à une carte cible ou à la liste de blocage, les règles sont fusionnées, envoyées au pilote et prennent effet immédiatement.',
          'Le routage fractionné utilise des callouts de redirection WFP à {{ALE_BIND_REDIRECT}} et {{ALE_CONNECT_REDIRECT}}, plus un garde {{ALE_AUTH_CONNECT}}. Les flux UDP et TCP sont liés à l’adresse de la carte cible, et les applications bloquées sont arrêtées avant toute création de connexion. Aucun serveur proxy, tunnel loopback ou pilote de capture de paquets n’intervient.',
        ],
        bullets: [
          'Carte cible injoignable, désactivée ou dépourvue de l’adresse IPv4/IPv6 requise ? Les applications liées sont bloquées plutôt que d’emprunter la route par défaut.',
          'Un chien de garde vérifie la disponibilité de la carte environ toutes les 0,18 seconde et suit un changement d’adresse IP. Les anciennes sockets sur l’adresse précédente restent bloquées jusqu’à ce que l’application se reconnecte.',
        ],
      },
      {
        id: 'split-routing',
        title: 'Routage fractionné : lier des apps à une carte',
        paragraphs: [
          'Utilisez le routage fractionné lorsqu’une application doit emprunter une liaison précise tandis que le reste du système garde sa route par défaut — par exemple, envoyer un jeu par partage de connexion USB pendant que le navigateur reste en Wi-Fi.',
        ],
        steps: [
          {
            title: 'Sélectionner la carte cible',
            desc: 'En haut de la page « Routage par application », choisissez la carte (Wi-Fi, Ethernet, partage de connexion USB, etc.). La carte affiche son adresse, son débit en direct, une courbe sur 60 secondes et le trafic cumulé.',
          },
          {
            title: 'Ajouter une application',
            desc: 'Glissez un {{.exe}} ou un {{.lnk}} sur la carte des applications liées, ou utilisez le bouton d’ajout. Le sélecteur liste les applications installées et en cours d’exécution avec recherche et filtres Tout / En cours / Installées ; Parcourir ouvre la boîte de dialogue Windows native. Les raccourcis sont résolus vers l’exécutable réel.',
          },
          {
            title: 'Vérifier les processus associés',
            desc: 'NetPicker analyse le dossier d’installation du produit (jusqu’à un ou deux niveaux au-dessus si nécessaire) et ajoute les exécutables associés comme les programmes de mise à jour et les assistants, jusqu’à huit au total. Les lignes sont regroupées sous une pastille « N associés » — cliquez pour déplier, ou agissez sur une seule ligne associée.',
          },
          {
            title: 'Choisir le mode strict ou compatible',
            desc: 'Le mode strict (par défaut) réécrit les liaisons génériques et explicites en unicast, ce qui est nécessaire aux applications UDP comme les jeux et les messageries. Le mode compatible ne réécrit que les liaisons génériques ; les liaisons explicites hors cible sont bloquées à échec fermé au lieu de retomber.',
          },
          {
            title: 'Redémarrer les applications après modification',
            desc: 'Les nouvelles règles sont actives immédiatement, mais les sockets créées avant la modification nécessitent un redémarrage complet de l’application. En attendant, le mode strict bloque les anciennes adresses source au lieu de les laisser fuir par l’adaptateur par défaut.',
          },
        ],
        note: 'La liste des applications liées n’affiche que celles rattachées à la carte actuellement sélectionnée. Les applications liées à d’autres cartes sont masquées avec un compteur dans le sous-titre de la carte ; changer de carte ne déplace pas les liaisons existantes.',
      },
      {
        id: 'app-blocking',
        title: 'Bloquer l’accès Internet d’une application',
        paragraphs: [
          'La page « Blocage d’applications » coupe entièrement une application du réseau — utile pour les jeux distrayants, les lanceurs, les outils bavards en télémétrie ou pour tester le comportement hors ligne d’une application.',
        ],
        bullets: [
          'Déplacez une application de la liste locale vers la liste de blocage, ou ajoutez n’importe quel {{.exe}} ou {{.lnk}} par parcours manuel ou glisser-déposer.',
          'Chaque application bloquée devient une règle stricte à cible nulle. Les flux TCP/UDP existants sont interrompus avec {{FwpsFlowAbort0}}, et les nouvelles connexions sont rejetées à {{ALE_AUTH_CONNECT}}.',
          'Les processus associés sont regroupés automatiquement et affichés sous une pastille « N associés » ; ramenez l’application principale pour restaurer tout le groupe, ou restaurez une seule ligne associée.',
          'Les composants partagés comme {{winget.exe}} ou {{WindowsPackageManagerServer.exe}} peuvent affecter d’autres applications qui les utilisent — dépliez le groupe et restaurez uniquement cette ligne si besoin.',
          'Si une même application est à la fois routée et bloquée, le blocage l’emporte. Le débloquer réactive la règle de routage existante.',
          'La liste est enregistrée dans {{blocked_apps.json}} et restaurée au prochain lancement de NetPicker.',
        ],
      },
      {
        id: 'monitoring',
        title: 'Surveillance du trafic et totaux cumulés',
        paragraphs: [
          'La carte de l’adaptateur affiche les débits montants et descendants en direct, une courbe sur 60 secondes et les octets cumulés depuis le début du suivi. Les totaux persistent entre les redémarrages dans {{traffic_stats.json}} et peuvent être réinitialisés depuis la carte sans toucher aux règles ni aux débits en direct.',
        ],
        bullets: [
          'Le débit par application s’appuie sur TCP ESTATS au niveau administrateur et ne couvre que les connexions TCP IPv4. Les connexions purement UDP, IPv6 uniquement ou inactives peuvent afficher 0 B/s même si le routage fonctionne.',
          'Le débit de l’adaptateur et les totaux proviennent des compteurs d’interface système.',
          'La carte des connexions actives liste les sockets actives des applications liées avec l’adresse locale, l’adresse distante et l’état.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: 'Zone de notification, démarrage et langue',
        paragraphs: [
          'Par défaut, fermer la fenêtre NetPicker la réduit dans la barre d’état système pour que les règles continuent de s’appliquer. Un clic gauche ou un double-clic sur l’icône de la zone de notification rouvre la fenêtre ; un clic droit propose Afficher la fenêtre ou Quitter et libérer les règles. Si l’option de réduction est désactivée, la fermeture demande confirmation puis quitte.',
        ],
        bullets: [
          'Quitter efface les règles noyau actives mais conserve {{rules.json}}, {{blocked_apps.json}} et {{settings.json}}, restaurés au lancement suivant.',
          'Activer « Démarrer avec Windows » crée la tâche d’ouverture de session élevée {{NetPickerAutostart}}, qui lance NetPicker réduit dans la zone de notification.',
          'La langue de l’interface se change instantanément entre chinois simplifié, anglais, japonais, allemand, français, espagnol, italien et coréen dans les paramètres et est enregistrée dans {{settings.json}}.',
        ],
      },
      {
        id: 'data-files',
        title: 'Fichiers de données et sauvegarde',
        paragraphs: [
          'NetPicker stocke sa configuration dans {{C:\\ProgramData\\NetPicker}}. Copiez les fichiers JSON pour sauvegarder ou migrer vos règles ; le pilote conserve de son côté un bloc de règles persistant dans {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}}.',
        ],
        table: {
          headers: ['Chemin', 'Rôle'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', 'Règles de routage fractionné, adresses des cartes cibles, modes et groupes associés'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', 'Applications bloquées et groupes de processus associés'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', 'Préférences de zone de notification, démarrage et langue'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', 'Octets cumulés en envoi et réception par adaptateur'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', 'Cache des icônes d’application extraites'],
          ],
        },
      },
      {
        id: 'limitations',
        title: 'Limites connues et compatibilité',
        paragraphs: ['NetPicker est un aperçu technique. Lisez ces limites avant de compter sur lui pour un travail important.'],
        bullets: [
          'Pilote signé en test : Secure Boot doit être désactivé et le mode Test de Windows activé. Inadapté aux ordinateurs sensibles, partagés ou gérés par une entreprise.',
          'Budget de règles partagé : routage fractionné et applications bloquées partagent jusqu’à 512 règles noyau ; les processus associés comptent dans la limite. Quand la place manque, l’application principale est conservée et un avertissement s’affiche.',
          'La correspondance d’identité des paquets UWP / AppContainer n’est pas encore implémentée ; les applications UWP risquent de ne pas être routables ni bloquables.',
          'Le débit par application se limite à TCP ESTATS IPv4 ; les débits UDP et IPv6 par application peuvent afficher 0 B/s.',
          'Vérifié uniquement sous Windows 10 22H2 et Windows 11 x64. Les autres versions de Windows et ARM64 ne sont pas testés.',
          'Les anti-triche ou processus protégés peuvent refuser de fonctionner avec un pilote signé en test (par exemple les jeux exigeant Secure Boot).',
          'La liaison s’applique aux nouvelles connexions ; les flux UDP créés avant la règle nécessitent un redémarrage de l’application pour être réécrits.',
        ],
      },
      {
        id: 'from-source',
        title: 'Exécuter et compiler depuis les sources',
        paragraphs: [
          'Les développeurs peuvent lancer NetPicker depuis les sources avec Python 3.12 x64, PySide6 6.12, psutil et pywin32. Le pilote et le service auxiliaire se compilent avec le SDK/WDK Windows et les Visual Studio Build Tools ; les étapes complètes figurent dans la documentation du dépôt.',
        ],
        bullets: [
          'Cloner le dépôt : {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          'Installer les dépendances avec {{pip install -r requirements.txt}} et lancer l’application avec {{python netpicker_main.py}}.',
          'Utiliser {{python netpicker_main.py --demo}} pour explorer l’interface sans toucher au pilote WFP.',
          'Les détails d’empaquetage et de compilation du pilote sont dans le README, {{docs/wfp-poc0-build.md}} et {{packaging/NetPicker.spec}}.',
        ],
      },
    ],
    cta: {
      title: 'Prêt à essayer NetPicker ?',
      lead: 'Téléchargez le paquet de test ou parcourez le code source sur GitHub.',
    },
  },

  faq: {
    seo: {
      title: 'FAQ NetPicker — Pilote signé en test, sécurité, installation et limites',
      description:
        'Réponses sur NetPicker : pourquoi désactiver Secure Boot et activer le mode Test, sécurité, désinstallation, versions de Windows et applications prises en charge, limites de règles, fichiers de données et dépannage.',
      keywords:
        'FAQ NetPicker, NetPicker Secure Boot, pilote signé en test, aide routage par application Windows, FAQ alternative ForceBindIP, désinstaller NetPicker',
    },
    hero: {
      eyebrow: 'FAQ',
      title: 'Questions fréquentes',
      lead: 'Des réponses directes sur le pilote signé en test, l’installation, le comportement du routage, les limites et le dépannage.',
    },
    items: [
      {
        q: 'Que fait exactement NetPicker ?',
        a: 'NetPicker lie des applications Windows choisies à une carte réseau précise au moyen d’un pilote noyau WFP, ou coupe complètement leur accès Internet. Les autres applications continuent d’utiliser le routage normal de Windows.',
      },
      {
        q: 'NetPicker est-il gratuit et open source ?',
        a: 'Oui. NetPicker est publié sous licence MIT. Le code source, les notes de conception et les versions se trouvent sur GitHub à 1378059546/NetPicker-Windows-Per-App-Router.',
      },
      {
        q: 'Pourquoi faut-il désactiver Secure Boot et activer le mode Test de Windows ?',
        a: 'Le pilote noyau est signé par un certificat de test local, et non par une signature approuvée par Microsoft. Windows ne charge les pilotes signés en test que si Secure Boot est désactivé et le mode Test (testsigning) activé. Une version de production nécessiterait un certificat de signature de code EV et une attestation/signature WHQL Microsoft ; le filigrane « Mode test » sur le bureau est un effet secondaire normal.',
      },
      {
        q: 'Est-ce sûr de l’installer sur mon PC principal ?',
        a: 'Seulement si vous comprenez le compromis : désactiver Secure Boot et activer le mode Test abaisse le niveau de sécurité au démarrage, et les permissions d’IOCTL du pilote de démonstration restent relativement permissives. Installez-le sur une machine qui vous appartient et en laquelle vous avez confiance — pas sur des systèmes partagés, gérés par une entreprise ou sensibles. Si BitLocker est activé, sauvegardez la clé de récupération ou suspendez la protection avant de modifier les paramètres de démarrage.',
      },
      {
        q: 'Comment désinstaller NetPicker et restaurer mon système ?',
        a: 'Exécutez {{2-卸载恢复.cmd}} dans le dossier NetPicker et redémarrez lorsque demandé. Le script arrête l’application, supprime le pilote et les services auxiliaires, efface le certificat de test et désactive le mode Test. Vous pouvez ensuite réactiver Secure Boot dans le BIOS. Les fichiers de règles dans {{C:\\ProgramData\\NetPicker}} sont conservés ; supprimez ce dossier manuellement pour un retrait complet.',
      },
      {
        q: 'Quelles versions de Windows et quelles applications sont prises en charge ?',
        a: 'Windows 10 22H2 et Windows 11, 64 bits, avec des droits administrateur — les configurations vérifiées à ce jour. Les autres versions de Windows et ARM64 ne sont pas testées. Les applications Win32 classiques lancées depuis un .exe peuvent être ajoutées (jeux, navigateurs, messageries, lanceurs, programmes de mise à jour), et les raccourcis .lnk sont résolus vers leur exécutable cible. Les applications UWP / AppContainer, les processus protégés et les anti-triche refusant les pilotes signés en test peuvent ne pas fonctionner.',
      },
      {
        q: 'Pourquoi une application utilise-t-elle encore l’ancienne route après un changement de carte ou de mode ?',
        a: 'Windows choisit l’interface sortante au moment où une socket se connecte. Les règles modifiées ensuite s’appliquent aux nouvelles connexions : quittez complètement l’application puis relancez-la. En attendant, le garde noyau bloque les sockets sur l’ancienne adresse source plutôt que de les laisser retomber sur l’adaptateur par défaut.',
      },
      {
        q: 'Que se passe-t-il si la carte cible se déconnecte ou change d’adresse IP ?',
        a: 'Les applications liées sont bloquées à échec fermé — elles ne retombent jamais sur l’adaptateur par défaut. Un chien de garde s’exécute environ toutes les 0,18 seconde, suit l’état de la carte et la nouvelle IP principale, puis rétablit le trafic dès que la carte redevient joignable. Redémarrez l’application pour déplacer les connexions existantes vers la nouvelle IP.',
      },
      {
        q: 'À quoi sert le regroupement des processus associés ?',
        a: 'Lorsque vous ajoutez une application, NetPicker analyse son dossier d’installation (et jusqu’à deux niveaux parents si nécessaire) à la recherche d’exécutables auxiliaires comme des programmes de mise à jour ou des composants de gestionnaire de paquets, jusqu’à huit. Ils rejoignent un groupe pour qu’un lanceur et ses assistants partagent une même route ou un même blocage. Vous pouvez déplier le groupe et retirer ou restaurer un processus associé individuellement. Des composants partagés comme winget.exe peuvent affecter d’autres applications qui les utilisent.',
      },
      {
        q: 'Pourquoi une application affiche-t-elle 0 B/s alors qu’elle est clairement en ligne ?',
        a: 'La mesure du débit par application repose sur Windows TCP ESTATS et ne couvre que les connexions TCP IPv4. Les applications purement UDP, IPv6 uniquement, inactives ou pas encore connectées peuvent afficher 0 B/s même si le routage est actif. Le graphique et les totaux au niveau de l’adaptateur reflètent toujours le trafic global de l’interface.',
      },
      {
        q: 'Combien de règles puis-je créer, et où sont stockées mes données ?',
        a: 'Le routage fractionné et les applications bloquées partagent une limite de 512 règles noyau, et chaque processus associé consomme un emplacement. Règles, applications bloquées, paramètres et totaux de trafic sont stockés en fichiers JSON dans {{C:\\ProgramData\\NetPicker}}. NetPicker n’a pas de compte cloud et n’envoie aucune télémétrie.',
      },
      {
        q: 'Ai-je besoin de Python ou d’un runtime ?',
        a: 'Non. Le paquet téléchargeable contient un NetPicker.exe autonome, le pilote, le service auxiliaire et les scripts d’installation. Python et PySide6 ne sont nécessaires que pour exécuter ou compiler depuis les sources.',
      },
      {
        q: 'Mon antivirus ou SmartScreen m’a averti — est-ce normal ?',
        a: 'Les pilotes noyau signés en test et les applications empaquetées en fichier unique déclenchent souvent des avertissements de réputation. Vérifiez le zip avec le SHA-256 publié et téléchargez uniquement depuis le dépôt GitHub officiel. Ajoutez le dossier décompressé à la liste de confiance de votre antivirus ; ne désactivez pas la protection en temps réel pour tout le système.',
      },
      {
        q: 'L’installation de NetPicker casse-t-elle d’autres applications ou mon VPN ?',
        a: 'Les applications non liées ne sont pas affectées par les règles de routage. Bloquer une application peut aussi toucher les processus de son groupe associé, et un VPN ou proxy qui modifie le routage peut interagir avec le choix de l’adaptateur. Quittez NetPicker depuis la zone de notification à tout moment pour libérer toutes les règles.',
      },
    ],
    more: {
      title: 'Toujours bloqué ou un bug trouvé ?',
      text: 'Recherchez les signalements existants ou ouvrez une nouvelle issue avec votre version de Windows, celle de NetPicker et les détails de {{%TEMP%\\netpicker-qml.log}}.',
      link: 'Ouvrir une issue sur GitHub',
    },
  },
};
