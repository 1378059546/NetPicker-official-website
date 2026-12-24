export default {
  meta: { name: 'Español', short: 'ES', htmlLang: 'es', ogLocale: 'es_ES' },

  common: {
    skip: 'Saltar al contenido principal',
    nav: { home: 'Resumen', download: 'Descarga', guide: 'Guía', faq: 'Preguntas frecuentes', github: 'Repositorio de GitHub' },
    actions: {
      download: 'Descargar para Windows',
      downloadShort: 'Descargar',
      guide: 'Leer la guía',
      source: 'Ver código fuente',
      release: 'Notas de versión',
      backHome: 'Volver al resumen',
    },
    footer: {
      blurb: 'Enrutado dividido por aplicación y bloqueo de Internet a nivel de kernel para Windows 10 y 11.',
      product: 'Producto',
      resources: 'Recursos',
      project: 'Proyecto',
      links: {
        releases: 'Versiones',
        readme: 'Documentación',
        issues: 'Seguimiento de errores',
        license: 'Licencia MIT',
        source: 'Código fuente',
        compat: 'Notas de compatibilidad WFP',
      },
      disclaimer:
        'NetPicker es software de código abierto bajo la licencia MIT. El controlador de kernel actual está firmado en modo de prueba y está destinado solo a pruebas personales; lee las notas de seguridad antes de instalarlo.',
      rights: '© 2026 Colaboradores de NetPicker.',
    },
    ui: {
      menu: 'Abrir menú',
      close: 'Cerrar menú',
      toc: 'En esta página',
      copy: 'Copiar',
      copied: 'Copiado',
      version: 'Versión',
      testBadge: 'Firmado en prueba',
      language: 'Idioma',
      newTab: 'Se abre en una pestaña nueva',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Enrutado por aplicación y bloqueo de Internet para Windows',
      description:
        'Controlador de kernel WFP de código abierto que vincula cada aplicación de Windows al adaptador de red que elijas — o bloquea por completo su acceso a Internet. Fail-closed, sin proxy y con licencia MIT.',
      keywords:
        'NetPicker, enrutado por aplicación Windows, enrutado dividido por aplicación, alternativa a ForceBindIP, bloquear Internet aplicación Windows, controlador de kernel WFP, vincular aplicación a adaptador de red, split tunneling',
    },
    hero: {
      badge: 'Código abierto · MIT · v0.1.0-test',
      title: 'Elige el adaptador de red de cada aplicación.',
      accent: 'O córtale Internet por completo.',
      lead:
        'NetPicker usa un controlador de kernel de Windows Filtering Platform (WFP) para vincular cada aplicación al adaptador que elijas. Si ese adaptador se queda sin conexión, las aplicaciones vinculadas se bloquean en modo fail-closed: nunca vuelven en silencio a la ruta predeterminada.',
      note: 'Controlador firmado en prueba · Windows 10 22H2 / 11 x64 · Requiere Secure Boot desactivado y el modo de prueba de Windows',
      chips: ['Enrutado dividido por app', 'Bloqueo de apps en un clic', 'TCP y UDP · IPv4 e IPv6'],
      visual: {
        alt: 'Interfaz oscura de NetPicker con aplicaciones vinculadas a Ethernet 2, velocidades en directo y tráfico por adaptador',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Fail-closed',
        blocked: '2 apps bloqueadas',
      },
    },
    stats: [
      { value: '512', label: 'reglas de kernel compartidas para enrutado y bloqueo' },
      { value: '8', label: 'procesos relacionados agrupados por aplicación' },
      { value: '0.18s', label: 'intervalo del watchdog tras cambios de adaptador o IP' },
      { value: 'MIT', label: 'gratis y de código abierto' },
    ],
    problem: {
      eyebrow: 'Por qué NetPicker',
      title: 'Tu ruta predeterminada no debería decidir por ti.',
      lead:
        'Portátiles, doble conexión de banda ancha y USB tethering hacen que tener dos redes a la vez sea lo normal. El enrutado estándar de Windows manda todo por la puerta de enlace predeterminada, y la mayoría de herramientas solo arreglan parte del problema.',
      points: [
        {
          title: 'Dos redes, una sola puerta de enlace predeterminada',
          desc: 'El trabajo, un juego y una descarga toman la misma ruta salvo que la aplicación colabore. Windows no ofrece un interruptor sencillo de adaptador por aplicación.',
        },
        {
          title: 'Los proxies solo cubren apps colaborativas',
          desc: 'Muchos juegos, mensajerías y actualizadores ignoran los proxies del sistema y la configuración SOCKS. Además, un proxy añade un salto más y otro punto de fallo.',
        },
        {
          title: 'La vinculación ingenua filtra al fallar',
          desc: 'Cuando un adaptador cae, las herramientas que solo enganchan llamadas de socket pueden volver a la interfaz predeterminada. NetPicker sigue en fail-closed: bloqueado, nunca filtrado.',
        },
      ],
    },
    features: {
      eyebrow: 'Funciones',
      title: 'Enrutado y bloqueo aplicados en el kernel',
      lead:
        'Sin proxy, sin túnel de loopback y sin sondeos para hacer cumplir las reglas. NetPicker trabaja en la capa de Windows Filtering Platform, por debajo de las propias aplicaciones.',
      items: [
        {
          icon: 'route',
          title: 'Enrutado dividido a nivel de kernel',
          desc: '{{ALE_BIND_REDIRECT}} y {{ALE_CONNECT_REDIRECT}} reescriben en el kernel los enlaces de flujo y las conexiones TCP. El modo estricto también gestiona apps UDP que se vinculan por sí mismas a un adaptador local.',
        },
        {
          icon: 'shield',
          title: 'Fail-closed si falla el adaptador',
          desc: '¿Adaptador sin conexión, deshabilitado o sin alguna familia de direcciones? Solo se bloquean las apps vinculadas: usan el adaptador de destino o nada. Las apps no vinculadas siguen funcionando.',
        },
        {
          icon: 'block',
          title: 'Bloqueo de Internet en un clic',
          desc: 'Arrastra una app a la lista de bloqueo para cortar por completo su Internet. Las reglas estrictas sin destino y {{FwpsFlowAbort0}} abortan los flujos TCP/UDP existentes y bloquean los nuevos.',
        },
        {
          icon: 'layers',
          title: 'Procesos relacionados agrupados automáticamente',
          desc: 'Actualizadores, asistentes y componentes de gestores de paquetes de la misma carpeta de instalación (hasta 8) se unen como grupo. Contráelos, mueve el grupo entero o actúa sobre un solo proceso.',
        },
        {
          icon: 'chart',
          title: 'Tráfico y conexiones en directo',
          desc: 'Consulta velocidades por app, rendimiento del adaptador con gráfica de 60 segundos, sockets activos y totales por adaptador que se conservan entre reinicios.',
        },
        {
          icon: 'sliders',
          title: 'Estricto, compatible y listo para la bandeja',
          desc: 'Cambia entre modo estricto y compatible por regla, ciérralo a la bandeja del sistema, inícialo con Windows y usa la interfaz en chino simplificado, inglés, japonés, alemán, francés, español, italiano o coreano.',
        },
      ],
    },
    how: {
      eyebrow: 'Cómo funciona',
      title: 'De la instalación a la primera regla en minutos',
      steps: [
        {
          title: 'Elige el adaptador de destino',
          desc: 'Selecciona Wi-Fi, Ethernet, un móvil compartido por USB u otra tarjeta de red. NetPicker sigue sus familias de direcciones y su IP principal cuando cambian.',
        },
        {
          title: 'Añade las apps que quieras enrutar',
          desc: 'Arrastra un .exe o un acceso directo, o elige apps en ejecución e instaladas desde el selector integrado. Los procesos relacionados se añaden automáticamente.',
        },
        {
          title: 'Las reglas se activan al instante',
          desc: 'Cada app se vincula de inmediato al adaptador elegido. Los sockets existentes necesitan reiniciar la app para aplicar las reglas nuevas, y mientras tanto nunca se filtran por la ruta predeterminada.',
        },
        {
          title: 'Ciérralo a la bandeja y sigue protegido',
          desc: 'Oculta NetPicker en la bandeja del sistema y deja que las reglas sigan funcionando. Sal cuando quieras para liberar todas las reglas del kernel conservando tu configuración.',
        },
      ],
    },
    screens: {
      eyebrow: 'Capturas de pantalla',
      title: 'Una consola oscura y enfocada en tus rutas',
      lead: 'Todo lo necesario cabe en tres pantallas: enrutado dividido, bloqueo de apps y ajustes.',
      items: [
        {
          key: 'split',
          title: 'Enrutado dividido por aplicación',
          caption: 'Apps vinculadas al adaptador seleccionado, con modo, velocidades en directo, totales del adaptador y conexiones activas.',
        },
        {
          key: 'picker',
          title: 'Añadir aplicaciones',
          caption: 'Busca apps instaladas y en ejecución, selecciona varias o examina cualquier archivo .exe o .lnk.',
        },
        {
          key: 'block',
          title: 'Bloqueo de Internet por app',
          caption: 'Mueve apps a la lista de bloqueo para abortar las conexiones existentes y detener las nuevas al instante.',
        },
      ],
      languageNote:
        'Las capturas muestran la interfaz en inglés, chino simplificado o japonés según disponibilidad. La interfaz de la aplicación admite ocho idiomas: chino simplificado, inglés, japonés, alemán, francés, español, italiano y coreano.',
    },
    compare: {
      eyebrow: 'Comparativa',
      title: 'Una alternativa moderna a ForceBindIP',
      lead:
        'ForceBindIP abrió el camino del enlace por aplicación en Windows. NetPicker está pensado para Windows 10 y 11 de doble pila, con aplicación en el kernel, agrupación automática de procesos y bloqueo de apps.',
      cols: ['Capacidad', 'NetPicker', 'ForceBindIP', 'Proxy / VPN por app'],
      rows: [
        { label: 'Dónde se aplican las reglas', np: 'Controlador de kernel WFP', fb: 'Inyección de DLL en modo usuario', proxy: 'Capa de aplicación o proxy' },
        { label: 'Apps TCP y UDP', np: 'Ambos, reescritos en el kernel', fb: 'Depende de la app', proxy: 'Solo apps compatibles con proxy' },
        { label: 'IPv4 e IPv6', np: 'Ambos compatibles', fb: 'No es su prioridad', proxy: 'Varía según el producto' },
        { label: 'Si cae el adaptador elegido', np: 'Fail-closed: apps vinculadas bloqueadas', fb: 'Sin garantía fail-closed', proxy: 'Normalmente fail-open' },
        { label: 'Bloquear Internet de una app', np: 'Integrado, aborta flujos abiertos', fb: 'No incluido', proxy: 'Objetivo distinto' },
        { label: 'Procesos relacionados', np: 'Agrupados automáticamente, hasta 8', fb: 'Añadir cada ruta a mano', proxy: 'Por app, si es compatible' },
        { label: 'Licencia y código', np: 'MIT, totalmente abierto', fb: 'Gratuito pero cerrado', proxy: 'Mayormente propietario' },
      ],
      note:
        'La comparativa refleja el comportamiento documentado y la información pública sobre ForceBindIP a diciembre de 2026. El comportamiento de proxies y VPN varía según el producto.',
    },
    safety: {
      title: 'Un controlador firmado en prueba: conoce primero las contrapartidas',
      body:
        'El controlador de kernel de NetPicker está firmado con un certificado de prueba local, no por Microsoft. Windows solo lo carga con Secure Boot desactivado y el modo de prueba activado. Eso cambia de verdad la seguridad de tu PC, así que instálalo solo en una máquina que sea tuya y de confianza.',
      points: [
        'Hay que desactivar Secure Boot y activar el modo de prueba de Windows; aparece una marca de agua «Modo de prueba» en el escritorio.',
        'No está pensado para equipos compartidos, gestionados por la empresa o sensibles, ni para configuraciones con BitLocker en las que reiniciar resulte incómodo.',
        'Avance técnico: las apps UWP aún no son compatibles y el controlador no tiene firma WHQL.',
      ],
      link: 'Leer las preguntas de seguridad',
    },
    cta: {
      title: 'Toma el control de todas tus rutas.',
      lead: 'Descarga la compilación de prueba, vincula tu primera app en minutos y lee la guía cuando quieras profundizar.',
      note: 'Gratis y de código abierto bajo licencia MIT · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'Descargar NetPicker v0.1.0-test — Enrutador y bloqueador por aplicación para Windows',
      description:
        'Descarga el paquete de prueba de NetPicker para Windows 10/11 x64: controlador de kernel WFP, app de escritorio, instalador y desinstalador. 173 MiB, licencia MIT. Comprueba el SHA-256 y los requisitos.',
      keywords:
        'descargar NetPicker, alternativa ForceBindIP descarga, enrutado por aplicación Windows descarga, software de enrutado dividido, bloquear Internet app Windows, descargar controlador WFP',
    },
    hero: {
      eyebrow: 'Descarga',
      title: 'Descargar NetPicker para Windows',
      lead:
        'La última compilación de prueba incluye todo lo necesario: sin Python, sin entorno de ejecución y sin asistente de instalación. Descomprime la carpeta, ejecuta el script de instalación y reinicia una vez.',
    },
    card: {
      tag: 'Última compilación · Firmada en prueba',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '21 de diciembre de 2026',
      description:
        'Paquete portátil completo: la app de escritorio NetPicker, el controlador de kernel WFP y su certificado de prueba, el servicio auxiliar, los scripts de instalación y desinstalación, y las guías de usuario.',
      primary: 'Descargar .zip · 173 MiB',
      secondary: 'Ver en GitHub Releases',
      hashLabel: 'SHA-256',
      details: [
        { k: 'Versión', v: 'v0.1.0-test' },
        { k: 'Tamaño del archivo', v: '181.726.909 bytes (173 MiB)' },
        { k: 'Plataforma', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: 'Licencia', v: 'MIT' },
        { k: 'Publicado', v: '21 dic 2026' },
        { k: 'Commit de origen', v: 'e277870' },
      ],
      checksumLink: 'SHA256SUMS.txt en GitHub',
      sourceLink: 'Explorar el código en GitHub',
      warning:
        'Controlador firmado en prueba: la instalación requiere desactivar Secure Boot y activar el modo de prueba de Windows. Lee los requisitos y las notas de seguridad antes de descargar o instalar.',
    },
    checksum: {
      title: 'Verifica la descarga',
      text: 'Compara el hash SHA-256 del zip descargado con el valor de abajo o con el archivo SHA256SUMS.txt de la versión. Ejecuta esto en PowerShell:',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: 'Antes de instalar',
      items: [
        'Windows 10 22H2 o Windows 11, de 64 bits, con una cuenta de administrador.',
        'Secure Boot desactivado en la BIOS/UEFI; de lo contrario, Windows no cargará el controlador firmado en prueba.',
        'BitLocker o cifrado de dispositivo: haz una copia de tu clave de recuperación o suspende la protección primero. Cambiar los ajustes de arranque puede pedirla.',
        'Un equipo que sea tuyo y de confianza, no una máquina compartida, gestionada por la empresa o sensible.',
        'El antivirus puede marcar el controlador de prueba o la app empaquetada en un solo archivo. Confía en la carpeta descomprimida en lugar de desactivar el antivirus.',
      ],
    },
    install: {
      eyebrow: 'Instalación',
      title: 'Instalar en cinco pasos',
      steps: [
        {
          title: 'Descomprime la carpeta completa',
          desc: 'Descomprime NetPicker-friend-test.zip en una ubicación fija como {{D:\\NetPicker}}. Mantén todos los archivos juntos; no copies solo {{NetPicker.exe}}.',
        },
        {
          title: 'Desactiva Secure Boot',
          desc: 'Reinicia y entra en la BIOS/UEFI (normalmente F2, Supr, F10 o Esc). En Security o Boot, pon Secure Boot en Disabled, guarda y vuelve a iniciar Windows.',
        },
        {
          title: 'Ejecuta {{1-安装测试版.cmd}}',
          desc: 'Haz doble clic en el primer script y acepta el aviso de UAC. Confía en el certificado de prueba, activa el modo de prueba de Windows y ofrece reiniciar.',
        },
        {
          title: 'Reinicia y ejecútalo otra vez',
          desc: 'Tras reiniciar, vuelve a hacer doble clic en {{1-安装测试版.cmd}}. Registra e inicia el controlador y el servicio auxiliar, y luego abre NetPicker.',
        },
        {
          title: 'Añade tus primeras apps',
          desc: 'Elige un adaptador de destino, añade una app y confirma que su tráfico sale por el adaptador elegido. La marca de agua «Modo de prueba» en el escritorio es normal.',
        },
      ],
      note: 'Una vez activado el modo de prueba, la marca de agua «Modo de prueba» permanece en el escritorio. No vuelvas a activar Secure Boot mientras el controlador esté instalado.',
    },
    uninstall: {
      title: 'Desinstalar y restaurar Windows',
      text: 'Haz doble clic en {{2-卸载恢复.cmd}} dentro de la carpeta de NetPicker. Detiene NetPicker, elimina el controlador y los servicios de filtrado, borra el certificado de prueba y desactiva el modo de prueba. Reinicia Windows y, si quieres, vuelve a activar Secure Boot en la BIOS. Los archivos de reglas guardados en {{C:\\ProgramData\\NetPicker}} se conservan.',
    },
    req: {
      eyebrow: 'Requisitos',
      title: 'Requisitos del sistema',
      rows: [
        { k: 'Sistema operativo', v: 'Windows 10 22H2 o Windows 11, 64 bits (verificado en ambos; otras versiones y ARM64 sin probar)' },
        { k: 'Procesador', v: 'Procesador x64' },
        { k: 'Permisos', v: 'Cuenta de administrador con UAC' },
        { k: 'Arranque y firma', v: 'Secure Boot desactivado; modo de prueba de Windows (testsigning) activado' },
        { k: 'Disco', v: 'Unos 180 MB para la carpeta descomprimida, en una ruta fija' },
        { k: 'Python', v: 'No hace falta para el usuario final: la app y los asistentes van incluidos' },
      ],
      note: '¿Prefieres compilar desde el código fuente? Los requisitos para desarrolladores están en la guía.',
    },
    cta: {
      title: '¿Instalado? Aprende a enrutar y bloquear apps.',
      lead: 'La guía cubre los modos de enrutado, los grupos de procesos relacionados, la monitorización, los archivos de datos y la desinstalación.',
    },
  },

  guide: {
    seo: {
      title: 'Guía de NetPicker — Enrutado por aplicación y bloqueo de apps en Windows',
      description:
        'Cómo usar NetPicker en Windows: vincula apps a un adaptador de red con WFP, bloquea Internet a una app, entiende los modos estricto y compatible, los archivos de datos y los límites conocidos.',
      keywords:
        'guía NetPicker, tutorial enrutado por aplicación Windows, vincular aplicación a adaptador de red, bloquear Internet app Windows, guía alternativa ForceBindIP, enrutado dividido WFP',
    },
    hero: {
      eyebrow: 'Guía',
      title: 'Enrutado por aplicación y bloqueo, paso a paso',
      lead:
        'Desde el primer inicio hasta el comportamiento avanzado: cómo enruta el tráfico NetPicker, cómo actúan las reglas, dónde se guardan los datos y qué esperar de la compilación de prueba.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'Cómo funciona NetPicker',
        paragraphs: [
          'NetPicker tiene dos partes: una interfaz de escritorio Qt Quick y un controlador de kernel de Windows Filtering Platform (WFP) con un pequeño servicio auxiliar. Cuando añades una app a un adaptador de destino o a la lista de bloqueo, las reglas se combinan, se envían al controlador y surten efecto de inmediato.',
          'El enrutado dividido usa callouts de redirección de WFP en {{ALE_BIND_REDIRECT}} y {{ALE_CONNECT_REDIRECT}}, además de una guarda {{ALE_AUTH_CONNECT}}. Los flujos UDP y TCP se vinculan a la dirección del adaptador de destino, y las apps bloqueadas se detienen antes de crear ninguna conexión. No interviene ningún servidor proxy, túnel de loopback ni controlador de captura de paquetes.',
        ],
        bullets: [
          '¿Adaptador de destino inaccesible, deshabilitado o sin la dirección IPv4/IPv6 necesaria? Las apps vinculadas se bloquean en lugar de salir por la ruta predeterminada.',
          'Un watchdog comprueba la disponibilidad del adaptador cada 0,18 segundos aproximadamente y sigue un cambio de dirección IP. Los sockets antiguos en la dirección anterior siguen bloqueados hasta que la app se reconecta.',
        ],
      },
      {
        id: 'split-routing',
        title: 'Enrutado dividido: vincula apps a un adaptador',
        paragraphs: [
          'Usa el enrutado dividido cuando una app deba salir por un enlace concreto mientras el resto del sistema mantiene su ruta predeterminada; por ejemplo, un juego por USB tethering mientras el navegador sigue en Wi-Fi.',
        ],
        steps: [
          {
            title: 'Selecciona el adaptador de destino',
            desc: 'En la parte superior de la página «Enrutado por aplicación», elige el adaptador (Wi-Fi, Ethernet, USB tethering y otros). La tarjeta muestra su dirección, velocidad en directo, curva de 60 segundos y tráfico acumulado.',
          },
          {
            title: 'Añade una aplicación',
            desc: 'Arrastra un {{.exe}} o un {{.lnk}} a la tarjeta de apps vinculadas o usa el botón de añadir. El selector lista apps instaladas y en ejecución con búsqueda y filtros Todas / En ejecución / Instaladas; Examinar abre el diálogo nativo de Windows. Los accesos directos se resuelven al ejecutable real.',
          },
          {
            title: 'Revisa los procesos relacionados',
            desc: 'NetPicker escanea la carpeta de instalación del producto (hasta uno o dos niveles por encima si hace falta) y añade ejecutables relacionados como actualizadores y asistentes, hasta ocho en total. Las filas se pliegan en una etiqueta «N relacionados»: haz clic para expandir o actúa sobre una sola fila relacionada.',
          },
          {
            title: 'Elige el modo estricto o compatible',
            desc: 'El modo estricto (predeterminado) reescribe los enlaces comodín y explícitos de unidifusión, necesario para apps UDP como juegos y mensajerías. El compatible solo reescribe los enlaces comodín; los enlaces explícitos que no son al destino se aplican en fail-closed en vez de volver atrás.',
          },
          {
            title: 'Reinicia las apps tras cambiar reglas',
            desc: 'Las reglas nuevas se activan de inmediato, pero los sockets creados antes del cambio necesitan un reinicio completo de la app. Mientras tanto, el modo estricto bloquea las direcciones de origen antiguas en lugar de filtrarlas por el adaptador predeterminado.',
          },
        ],
        note: 'La lista de apps vinculadas solo muestra las asociadas al adaptador seleccionado ahora. Las apps vinculadas a otros adaptadores se ocultan con un contador en el subtítulo de la tarjeta; cambiar de adaptador no mueve los enlaces existentes.',
      },
      {
        id: 'app-blocking',
        title: 'Bloquear el Internet de una app',
        paragraphs: [
          'La página «Bloqueo de apps» corta por completo la red a una aplicación; resulta útil para juegos que distraen, lanzadores, herramientas con mucha telemetría o para probar cómo se comporta una app sin conexión.',
        ],
        bullets: [
          'Mueve una app de la lista local a la lista de bloqueo, o añade cualquier {{.exe}} o {{.lnk}} examinando manualmente o arrastrando y soltando.',
          'Cada app bloqueada se convierte en una regla estricta sin destino. Los flujos TCP/UDP existentes se abortan con {{FwpsFlowAbort0}} y las conexiones nuevas se rechazan en {{ALE_AUTH_CONNECT}}.',
          'Los procesos relacionados se agrupan automáticamente y se muestran como etiqueta «N relacionados»; arrastra la app principal de vuelta para restaurar el grupo entero, o restaura una sola fila relacionada.',
          'Los componentes compartidos como {{winget.exe}} o {{WindowsPackageManagerServer.exe}} pueden afectar a otras apps que los usan: expande el grupo y restaura solo esa fila si hace falta.',
          'Si una misma app está enrutada y bloqueada a la vez, gana el bloqueo. Al desbloquearla, la regla de enrutado existente vuelve a estar activa.',
          'La lista se guarda en {{blocked_apps.json}} y se restaura la próxima vez que se ejecuta NetPicker.',
        ],
      },
      {
        id: 'monitoring',
        title: 'Monitorización de tráfico y totales acumulados',
        paragraphs: [
          'La tarjeta del adaptador muestra velocidades de subida y bajada en directo, una gráfica de 60 segundos y los bytes acumulados desde que empezó el seguimiento. Los totales se conservan entre reinicios en {{traffic_stats.json}} y pueden restablecerse desde la tarjeta sin afectar a las reglas ni a las velocidades en directo.',
        ],
        bullets: [
          'La velocidad por app usa TCP ESTATS con permisos de administrador y cubre solo conexiones TCP IPv4. Las conexiones solo UDP, solo IPv6 o inactivas pueden mostrar 0 B/s aunque el enrutado funcione.',
          'La velocidad del adaptador y los totales provienen de los contadores de interfaz del sistema.',
          'La tarjeta de conexiones activas lista los sockets de las apps vinculadas con dirección local, dirección remota y estado.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: 'Bandeja, inicio automático e idioma',
        paragraphs: [
          'De forma predeterminada, cerrar la ventana de NetPicker la minimiza a la bandeja del sistema para que las reglas sigan activas. Haz clic izquierdo o doble clic en el icono de la bandeja para reabrir la ventana; con el clic derecho puedes Mostrar ventana o Salir y liberar las reglas. Si la opción de minimizar está desactivada, al cerrar pide confirmación y sale.',
        ],
        bullets: [
          'Salir borra las reglas activas del kernel pero conserva {{rules.json}}, {{blocked_apps.json}} y {{settings.json}}, que se restauran en el siguiente inicio.',
          'Activar «Iniciar con Windows» crea la tarea de inicio de sesión con privilegios {{NetPickerAutostart}}, que inicia NetPicker minimizado en la bandeja.',
          'El idioma de la interfaz se cambia al instante entre chino simplificado, inglés, japonés, alemán, francés, español, italiano y coreano en Ajustes y se guarda en {{settings.json}}.',
        ],
      },
      {
        id: 'data-files',
        title: 'Archivos de datos y copias de seguridad',
        paragraphs: [
          'NetPicker guarda su configuración en {{C:\\ProgramData\\NetPicker}}. Copia los archivos JSON para respaldar o migrar tus reglas; el controlador mantiene por su cuenta un bloque de reglas persistente en {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}}.',
        ],
        table: {
          headers: ['Ruta', 'Función'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', 'Reglas de enrutado dividido, direcciones de adaptadores de destino, modos y grupos relacionados'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', 'Apps bloqueadas y grupos de procesos relacionados'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', 'Preferencias de bandeja, inicio automático e idioma de la interfaz'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', 'Bytes acumulados de subida y bajada por adaptador'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', 'Caché de iconos de aplicaciones extraídos'],
          ],
        },
      },
      {
        id: 'limitations',
        title: 'Límites conocidos y compatibilidad',
        paragraphs: ['NetPicker es un avance técnico. Lee estos límites antes de confiar en él para trabajo importante.'],
        bullets: [
          'Controlador firmado en prueba: Secure Boot debe estar desactivado y el modo de prueba de Windows activado. No es adecuado para equipos sensibles, compartidos o gestionados por la empresa.',
          'Presupuesto de reglas compartido: el enrutado dividido y las apps bloqueadas comparten hasta 512 reglas de kernel; los procesos relacionados también cuentan. Cuando se agota el espacio, se conserva la app principal y se muestra un aviso.',
          'La coincidencia de identidad de paquetes UWP / AppContainer aún no está implementada; las apps UWP pueden no ser enrutables ni bloqueables.',
          'La velocidad por app se limita a TCP ESTATS IPv4; las tasas por app de UDP e IPv6 pueden mostrar 0 B/s.',
          'Verificado solo en Windows 10 22H2 y Windows 11 x64. Otras versiones de Windows y ARM64 no se han probado.',
          'Los anticheat o procesos protegidos pueden negarse a ejecutarse junto a un controlador firmado en prueba (por ejemplo, juegos que exigen Secure Boot).',
          'La vinculación se aplica a las conexiones nuevas; los flujos UDP creados antes de la regla necesitan reiniciar la app para reescribirse.',
        ],
      },
      {
        id: 'from-source',
        title: 'Ejecutar y compilar desde el código fuente',
        paragraphs: [
          'Los desarrolladores pueden ejecutar NetPicker desde el código fuente con Python 3.12 x64, PySide6 6.12, psutil y pywin32. El controlador y el servicio auxiliar se compilan con Windows SDK/WDK y Visual Studio Build Tools; los pasos completos están en la documentación del repositorio.',
        ],
        bullets: [
          'Clona el repositorio: {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          'Instala las dependencias con {{pip install -r requirements.txt}} e inicia la app con {{python netpicker_main.py}}.',
          'Usa {{python netpicker_main.py --demo}} para explorar la interfaz sin tocar el controlador WFP.',
          'Los detalles de empaquetado y compilación del controlador están en el README, {{docs/wfp-poc0-build.md}} y {{packaging/NetPicker.spec}}.',
        ],
      },
    ],
    cta: {
      title: '¿Listo para probar NetPicker?',
      lead: 'Descarga el paquete de prueba o explora el código fuente en GitHub.',
    },
  },

  faq: {
    seo: {
      title: 'Preguntas frecuentes de NetPicker — Controlador firmado en prueba, seguridad, instalación y límites',
      description:
        'Respuestas sobre NetPicker: por qué necesita Secure Boot desactivado y el modo de prueba, seguridad, desinstalación, versiones de Windows y apps compatibles, límites de reglas, archivos de datos y solución de problemas.',
      keywords:
        'FAQ NetPicker, NetPicker Secure Boot, controlador firmado en prueba, ayuda enrutado por aplicación Windows, FAQ alternativa ForceBindIP, desinstalar NetPicker',
    },
    hero: {
      eyebrow: 'Preguntas frecuentes',
      title: 'Preguntas frecuentes',
      lead: 'Respuestas claras sobre el controlador firmado en prueba, la instalación, el comportamiento del enrutado, los límites y la solución de problemas.',
    },
    items: [
      {
        q: '¿Qué hace exactamente NetPicker?',
        a: 'NetPicker vincula aplicaciones de Windows elegidas a un adaptador de red concreto mediante un controlador de kernel WFP, o bloquea por completo su acceso a Internet. Las demás aplicaciones siguen usando el enrutado normal de Windows.',
      },
      {
        q: '¿NetPicker es gratis y de código abierto?',
        a: 'Sí. NetPicker se publica bajo la licencia MIT. El código fuente, las notas de diseño y las versiones están en GitHub en 1378059546/NetPicker-Windows-Per-App-Router.',
      },
      {
        q: '¿Por qué necesita Secure Boot desactivado y el modo de prueba de Windows?',
        a: 'El controlador de kernel está firmado con un certificado de prueba local, no con una firma de confianza de Microsoft. Windows solo carga controladores firmados en prueba si Secure Boot está desactivado y el modo de prueba (testsigning) activado. Una versión de producción necesitaría un certificado de firma de código EV y atestación/firma WHQL de Microsoft; la marca de agua «Modo de prueba» del escritorio es un efecto secundario normal.',
      },
      {
        q: '¿Es seguro instalarlo en mi PC principal?',
        a: 'Solo si entiendes la contrapartida: desactivar Secure Boot y activar el modo de prueba reduce la seguridad de arranque, y los permisos de IOCTL del controlador de prueba de concepto aún son relativamente permisivos. Instálalo en una máquina que sea tuya y de confianza, no en sistemas compartidos, gestionados por la empresa o sensibles. Si BitLocker está activado, haz una copia de la clave de recuperación o suspende la protección antes de cambiar los ajustes de arranque.',
      },
      {
        q: '¿Cómo desinstalo NetPicker y restauro mi sistema?',
        a: 'Ejecuta {{2-卸载恢复.cmd}} en la carpeta de NetPicker y reinicia cuando se pida. El script detiene la app, elimina el controlador y los servicios auxiliares, borra el certificado de prueba y desactiva el modo de prueba. Después puedes volver a activar Secure Boot en la BIOS. Los archivos de reglas en {{C:\\ProgramData\\NetPicker}} se conservan; elimina esa carpeta a mano para una retirada completa.',
      },
      {
        q: '¿Qué versiones de Windows y apps son compatibles?',
        a: 'Windows 10 22H2 y Windows 11, de 64 bits, con permisos de administrador: las configuraciones verificadas hasta ahora. Otras versiones de Windows y ARM64 no se han probado. Se pueden añadir apps Win32 clásicas iniciadas desde un .exe (juegos, navegadores, mensajerías, lanzadores, actualizadores), y los accesos directos .lnk se resuelven a su ejecutable de destino. Las apps UWP / AppContainer, los procesos protegidos y los anticheat que rechazan controladores firmados en prueba pueden no funcionar.',
      },
      {
        q: '¿Por qué una app sigue usando la ruta antigua tras cambiar de adaptador o de modo?',
        a: 'Windows elige la interfaz de salida cuando un socket se conecta. Las reglas cambiadas después se aplican a conexiones nuevas, así que cierra la app por completo y vuelve a abrirla. Hasta entonces, la guarda del kernel bloquea los sockets en la dirección de origen antigua en vez de dejarlos caer al adaptador predeterminado.',
      },
      {
        q: '¿Qué ocurre si el adaptador de destino se desconecta o cambia de dirección IP?',
        a: 'Las apps vinculadas se bloquean en fail-closed: nunca caen al adaptador predeterminado. Un watchdog se ejecuta cada 0,18 segundos aproximadamente, sigue el estado del adaptador y la nueva IP principal, y restaura el tráfico cuando el adaptador vuelve a ser accesible. Reinicia la app para mover las conexiones existentes a la nueva IP.',
      },
      {
        q: '¿Para qué sirve agrupar procesos relacionados?',
        a: 'Al añadir una app, NetPicker escanea su carpeta de instalación (y hasta dos niveles superiores si hace falta) buscando ejecutables auxiliares como actualizadores o componentes de gestores de paquetes, hasta ocho. Se unen como grupo para que un lanzador y sus asistentes compartan una ruta o un bloqueo. Puedes expandir el grupo y quitar o restaurar un proceso relacionado por separado. Componentes compartidos como winget.exe pueden afectar a otras apps que los usan.',
      },
      {
        q: '¿Por qué una app muestra 0 B/s si está claramente en línea?',
        a: 'La medición de velocidad por app se basa en Windows TCP ESTATS y solo cubre conexiones TCP IPv4. Las apps solo UDP, solo IPv6, inactivas o aún sin conectar pueden mostrar 0 B/s aunque el enrutado esté activo. La gráfica y los totales a nivel de adaptador siempre reflejan el tráfico total de la interfaz.',
      },
      {
        q: '¿Cuántas reglas puedo crear y dónde se guardan mis datos?',
        a: 'El enrutado dividido y las apps bloqueadas comparten un límite de 512 reglas de kernel, y cada proceso relacionado consume un hueco. Las reglas, apps bloqueadas, ajustes y totales de tráfico se guardan como archivos JSON en {{C:\\ProgramData\\NetPicker}}. NetPicker no tiene cuenta en la nube ni envía telemetría.',
      },
      {
        q: '¿Necesito Python o algún entorno de ejecución?',
        a: 'No. El paquete descargable contiene un NetPicker.exe autónomo, el controlador, el servicio auxiliar y los scripts de instalación. Python y PySide6 solo hacen falta para ejecutar o compilar desde el código fuente.',
      },
      {
        q: 'El antivirus o SmartScreen me avisaron: ¿es normal?',
        a: 'Los controladores de kernel firmados en prueba y las apps empaquetadas en un solo archivo suelen activar avisos de reputación. Verifica el zip con el SHA-256 publicado y descarga solo del repositorio oficial de GitHub. Añade la carpeta descomprimida a la lista de confianza de tu antivirus; no desactives la protección en tiempo real en todo el sistema.',
      },
      {
        q: '¿Instalar NetPicker rompe otras apps o mi VPN?',
        a: 'Las apps no vinculadas no se ven afectadas por las reglas de enrutado. Bloquear una app también puede afectar a los procesos de su grupo relacionado, y una VPN o proxy que cambie el enrutado puede interactuar con la selección de adaptador. Sal de NetPicker desde la bandeja cuando quieras para liberar todas las reglas.',
      },
    ],
    more: {
      title: '¿Sigues atascado o encontraste un error?',
      text: 'Busca informes existentes o abre una incidencia nueva con tu versión de Windows, la versión de NetPicker y los detalles de {{%TEMP%\\netpicker-qml.log}}.',
      link: 'Abrir una incidencia en GitHub',
    },
  },
};
