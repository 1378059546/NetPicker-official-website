export default {
  meta: { name: 'English', short: 'EN', htmlLang: 'en', ogLocale: 'en_US' },

  common: {
    skip: 'Skip to main content',
    nav: { home: 'Overview', download: 'Download', guide: 'Guide', faq: 'FAQ', github: 'GitHub repository' },
    actions: {
      download: 'Download for Windows',
      downloadShort: 'Download',
      guide: 'Read the guide',
      source: 'View source',
      release: 'Release notes',
      backHome: 'Back to overview',
    },
    footer: {
      blurb: 'Kernel-level per-app split routing and internet blocking for Windows 10 and 11.',
      product: 'Product',
      resources: 'Resources',
      project: 'Project',
      links: {
        releases: 'Releases',
        readme: 'Documentation',
        issues: 'Issue tracker',
        license: 'MIT License',
        source: 'Source code',
        compat: 'WFP compatibility notes',
      },
      disclaimer:
        'NetPicker is open-source software under the MIT License. The current kernel driver is test-signed and intended for personal testing only; review the security notes before installing.',
      rights: '© 2026 NetPicker contributors.',
    },
    ui: {
      menu: 'Open menu',
      close: 'Close menu',
      toc: 'On this page',
      copy: 'Copy',
      copied: 'Copied',
      version: 'Version',
      testBadge: 'Test-signed',
      language: 'Language',
      newTab: 'Opens in a new tab',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Per-App Split Routing & Internet Blocker for Windows',
      description:
        'Open-source WFP kernel driver that binds each Windows app to the network adapter you choose — or blocks its internet completely. Fail-closed, no proxy, MIT licensed.',
      keywords:
        'NetPicker, per-app routing Windows, per-app split routing, ForceBindIP alternative, block app internet Windows, WFP kernel driver, bind app to network adapter, split tunneling',
    },
    hero: {
      badge: 'Open source · MIT · v0.1.0-test',
      title: 'Pick the network adapter for every app.',
      accent: 'Or cut its internet entirely.',
      lead:
        'NetPicker uses a Windows Filtering Platform (WFP) kernel driver to bind each application to the adapter you choose. If that adapter goes offline, bound apps are blocked fail-closed — they never silently fall back to your default route.',
      note: 'Test-signed driver · Windows 10 22H2 / 11 x64 · Requires Secure Boot off and Windows Test Mode',
      chips: ['Per-app split routing', 'Instant app blocker', 'TCP & UDP · IPv4 & IPv6'],
      visual: {
        alt: 'NetPicker dark desktop interface showing applications bound to Ethernet 2 with live speeds and per-adapter traffic',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Fail-closed',
        blocked: '2 apps blocked',
      },
    },
    stats: [
      { value: '512', label: 'shared kernel rules for routing and blocking' },
      { value: '8', label: 'related processes grouped per app' },
      { value: '0.18s', label: 'watchdog interval after adapter or IP changes' },
      { value: 'MIT', label: 'free and open source' },
    ],
    problem: {
      eyebrow: 'Why NetPicker',
      title: "Your default route shouldn't decide for you.",
      lead:
        'Laptops, dual broadband and USB tethering all mean two networks at once. Standard Windows routing sends everything down the default gateway — and most tools only fix part of the problem.',
      points: [
        {
          title: 'Two networks, one default gateway',
          desc: 'Work traffic, a game and a download all take the same route unless an app cooperates. Windows has no simple per-app adapter switch.',
        },
        {
          title: 'Proxies only cover cooperative apps',
          desc: 'Many games, messengers and updaters ignore system proxies and SOCKS settings. Proxies also add another hop and another point of failure.',
        },
        {
          title: 'Naive binding leaks on failure',
          desc: 'When an adapter drops, tools that only hook socket calls can fall back to the default interface. NetPicker stays fail-closed — blocked, never leaked.',
        },
      ],
    },
    features: {
      eyebrow: 'Features',
      title: 'Routing and blocking, enforced in the kernel',
      lead:
        'No proxy, no loopback tunnel, no polling to enforce rules. NetPicker works at the Windows Filtering Platform layer, below the applications themselves.',
      items: [
        {
          icon: 'route',
          title: 'Kernel-level split routing',
          desc: '{{ALE_BIND_REDIRECT}} and {{ALE_CONNECT_REDIRECT}} rewrite flow binding and TCP connects in the kernel. Strict mode also handles UDP apps that bind to a local adapter themselves.',
        },
        {
          icon: 'shield',
          title: 'Fail-closed when an adapter fails',
          desc: 'Adapter offline, disabled or missing an address family? Only bound apps are blocked — they use the target adapter or nothing at all. Unbound apps keep working.',
        },
        {
          icon: 'block',
          title: 'One-click internet blocker',
          desc: 'Drop an app into the block list to cut its internet entirely. Zero-target strict rules and {{FwpsFlowAbort0}} abort existing TCP/UDP flows and block new ones.',
        },
        {
          icon: 'layers',
          title: 'Related processes grouped automatically',
          desc: 'Updaters, helpers and package-manager components in the same install directory (up to 8) join as a group. Collapse them, move the whole group or act on one process.',
        },
        {
          icon: 'chart',
          title: 'Live traffic and connections',
          desc: 'Watch per-app speeds, adapter throughput with a 60-second graph, active sockets and per-adapter totals that persist across restarts.',
        },
        {
          icon: 'sliders',
          title: 'Strict, compatible and tray-ready',
          desc: 'Switch strict or compatible mode per rule, close to the system tray, start at logon, and run the interface in Simplified Chinese, English, Japanese, German, French, Spanish, Italian or Korean.',
        },
      ],
    },
    how: {
      eyebrow: 'How it works',
      title: 'From install to first rule in minutes',
      steps: [
        {
          title: 'Choose a target adapter',
          desc: 'Select Wi-Fi, Ethernet, a USB-tethered phone or another NIC. NetPicker tracks its address families and primary IP as they change.',
        },
        {
          title: 'Add the apps to route',
          desc: 'Drag in an .exe or shortcut, or pick running and installed apps from the built-in chooser. Related processes are added automatically.',
        },
        {
          title: 'Rules go live immediately',
          desc: 'Each app is bound to the chosen adapter right away. Existing sockets need an app restart to pick up changed rules — and never leak through the default route in the meantime.',
        },
        {
          title: 'Close to tray, stay protected',
          desc: 'Hide NetPicker in the system tray and let rules keep running. Exit at any time to release all kernel rules while keeping your configuration.',
        },
      ],
    },
    screens: {
      eyebrow: 'Screenshots',
      title: 'A focused dark console for your routes',
      lead: 'Everything you need lives on three screens: split routing, app blocking and settings.',
      items: [
        {
          key: 'split',
          title: 'Per-app split routing',
          caption: 'Apps bound to the selected adapter, with mode, live speeds, adapter totals and active connections.',
        },
        {
          key: 'picker',
          title: 'Add applications',
          caption: 'Search installed and running apps, multi-select, or browse for any .exe or .lnk file.',
        },
        {
          key: 'block',
          title: 'App internet blocker',
          caption: 'Move apps to the block list to abort existing connections and stop new ones instantly.',
        },
      ],
      languageNote:
        'Screenshots show the interface in English, Simplified Chinese or Japanese where available; the application UI supports eight languages: Simplified Chinese, English, Japanese, German, French, Spanish, Italian and Korean.',
    },
    compare: {
      eyebrow: 'Comparison',
      title: 'A modern alternative to ForceBindIP',
      lead:
        'ForceBindIP pioneered per-app adapter binding on Windows. NetPicker is built for dual-stack Windows 10 and 11 with kernel enforcement, automatic process grouping and an app blocker.',
      cols: ['Capability', 'NetPicker', 'ForceBindIP', 'Proxy / per-app VPN'],
      rows: [
        { label: 'Where rules are enforced', np: 'WFP kernel driver', fb: 'User-mode DLL injection', proxy: 'Application or proxy layer' },
        { label: 'TCP and UDP apps', np: 'Both, rewritten in the kernel', fb: 'Depends on the app', proxy: 'Proxy-aware apps only' },
        { label: 'IPv4 and IPv6', np: 'Both supported', fb: 'Not its focus', proxy: 'Varies by product' },
        { label: 'When the chosen adapter drops', np: 'Fail-closed — bound apps blocked', fb: 'No fail-closed guarantee', proxy: 'Usually fails open' },
        { label: "Block an app's internet", np: 'Built-in, aborts open flows', fb: 'Not included', proxy: 'Not the same goal' },
        { label: 'Related processes', np: 'Grouped automatically, up to 8', fb: 'Add each path manually', proxy: 'Per-app, if supported' },
        { label: 'License and source', np: 'MIT, fully open source', fb: 'Freeware, closed source', proxy: 'Mostly proprietary' },
      ],
      note:
        'Comparison reflects documented behavior and public information about ForceBindIP as of December 2026. Proxy and VPN behavior varies by product.',
    },
    safety: {
      title: 'A test-signed driver — know the trade-offs first',
      body:
        "NetPicker's kernel driver is signed with a local test certificate, not by Microsoft. Windows only loads it with Secure Boot disabled and Test Mode enabled. That is a real change to your PC's security posture, so install it only on a machine you own and trust.",
      points: [
        'Secure Boot must be turned off and Windows Test Mode enabled; a “Test Mode” watermark appears on the desktop.',
        'Not intended for shared, company-managed or sensitive machines, or BitLocker setups where a reboot is inconvenient.',
        'Technical preview: UWP apps are not supported yet, and the driver is not WHQL-signed.',
      ],
      link: 'Read the safety FAQ',
    },
    cta: {
      title: 'Take control of every route.',
      lead: 'Download the test build, bind your first app in minutes, and read the guide when you want to go deeper.',
      note: 'Free and open source under the MIT License · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'Download NetPicker v0.1.0-test — Windows Per-App Router & Blocker',
      description:
        'Download the NetPicker test bundle for Windows 10/11 x64: WFP kernel driver, desktop app, installer and uninstaller. 173 MiB, MIT licensed. Check SHA-256 and requirements.',
      keywords:
        'NetPicker download, ForceBindIP alternative download, per-app routing Windows download, split routing software, block app internet Windows, WFP driver download',
    },
    hero: {
      eyebrow: 'Download',
      title: 'Download NetPicker for Windows',
      lead:
        'The latest test build bundles everything you need — no Python, no runtime and no setup wizard. Extract the folder, run the installer script and reboot once.',
    },
    card: {
      tag: 'Latest build · Test-signed',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '21 December 2026',
      description:
        'Complete portable package: the NetPicker desktop app, WFP kernel driver and test certificate, helper service, install and uninstall scripts, and user guides.',
      primary: 'Download .zip · 173 MiB',
      secondary: 'View on GitHub Releases',
      hashLabel: 'SHA-256',
      details: [
        { k: 'Version', v: 'v0.1.0-test' },
        { k: 'File size', v: '181,726,909 bytes (173 MiB)' },
        { k: 'Platform', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: 'License', v: 'MIT' },
        { k: 'Released', v: '21 Dec 2026' },
        { k: 'Source commit', v: 'e277870' },
      ],
      checksumLink: 'SHA256SUMS.txt on GitHub',
      sourceLink: 'Browse the source on GitHub',
      warning:
        'Test-signed driver: installing requires disabling Secure Boot and enabling Windows Test Mode. Read the requirements and security notes before you download or install.',
    },
    checksum: {
      title: 'Verify the download',
      text: 'Compare the SHA-256 hash of the downloaded zip with the value below or with the release SHA256SUMS.txt. Run this in PowerShell:',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: 'Before you install',
      items: [
        'Windows 10 22H2 or Windows 11, 64-bit, with an administrator account.',
        'Secure Boot turned off in BIOS/UEFI — Windows will not load the test-signed driver otherwise.',
        'BitLocker or device encryption: back up your recovery key or suspend protection first. Changing boot settings can prompt for it.',
        'A computer you own and trust — not a shared, company-managed or sensitive machine.',
        'Antivirus may flag the test driver or single-file app. Trust the extracted folder rather than switching off your antivirus.',
      ],
    },
    install: {
      eyebrow: 'Installation',
      title: 'Install in five steps',
      steps: [
        {
          title: 'Extract the complete folder',
          desc: 'Unzip NetPicker-friend-test.zip to a fixed location such as {{D:\\NetPicker}}. Keep every file together; do not copy only {{NetPicker.exe}}.',
        },
        {
          title: 'Turn off Secure Boot',
          desc: 'Restart and enter your BIOS/UEFI (usually F2, Del, F10 or Esc). Under Security or Boot, set Secure Boot to Disabled, save and boot back into Windows.',
        },
        {
          title: 'Run {{1-安装测试版.cmd}}',
          desc: 'Double-click the first script and approve the UAC prompt. It trusts the test certificate, enables Windows Test Mode and offers to restart.',
        },
        {
          title: 'Restart and run it again',
          desc: 'After the restart, double-click {{1-安装测试版.cmd}} again. It registers and starts the driver and helper service, then opens NetPicker.',
        },
        {
          title: 'Add your first apps',
          desc: 'Pick a target adapter, add an app and confirm its traffic goes through the adapter you chose. The desktop “Test Mode” watermark is expected.',
        },
      ],
      note: 'Once Test Mode is enabled, the “Test Mode” watermark stays on the desktop. Do not re-enable Secure Boot while the driver is installed.',
    },
    uninstall: {
      title: 'Uninstall and restore Windows',
      text: 'Double-click {{2-卸载恢复.cmd}} in the NetPicker folder. It stops NetPicker, removes the driver and filter services, deletes the test certificate and turns Test Mode off. Restart Windows, then optionally re-enable Secure Boot in BIOS. Saved rule files in {{C:\\ProgramData\\NetPicker}} are kept.',
    },
    req: {
      eyebrow: 'Requirements',
      title: 'System requirements',
      rows: [
        { k: 'Operating system', v: 'Windows 10 22H2 or Windows 11, 64-bit (verified on both; other versions and ARM64 are untested)' },
        { k: 'Processor', v: 'x64 processor' },
        { k: 'Permissions', v: 'Administrator account with UAC' },
        { k: 'Boot and signing', v: 'Secure Boot disabled; Windows Test Mode (testsigning) enabled' },
        { k: 'Disk', v: 'Around 180 MB for the extracted folder, placed at a fixed path' },
        { k: 'Python', v: 'Not required for end users — the app and helpers are bundled' },
      ],
      note: 'Want to build from source instead? Developer requirements are listed in the guide.',
    },
    cta: {
      title: 'Installed? Learn to route and block apps.',
      lead: 'The guide covers split-routing modes, related-process groups, monitoring, data files and uninstall.',
    },
  },

  guide: {
    seo: {
      title: 'NetPicker Guide — Per-App Routing & App Blocking on Windows',
      description:
        'How to use NetPicker on Windows: bind apps to a network adapter with WFP, block an app\u2019s internet, understand strict and compatible modes, data files and known limits.',
      keywords:
        'NetPicker guide, per-app routing Windows tutorial, bind application to network adapter, block app internet Windows, ForceBindIP alternative guide, WFP split routing',
    },
    hero: {
      eyebrow: 'Guide',
      title: 'Per-app routing and blocking, step by step',
      lead:
        'From first launch to advanced behaviour: how NetPicker routes traffic, how rules behave, where data is stored and what to expect from the test build.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'How NetPicker works',
        paragraphs: [
          'NetPicker has two parts: a Qt Quick desktop interface and a Windows Filtering Platform (WFP) kernel driver with a small helper service. When you add an app to a target adapter or to the block list, the rules are merged and pushed to the driver, where they take effect immediately.',
          'Split routing uses WFP redirection callouts at {{ALE_BIND_REDIRECT}} and {{ALE_CONNECT_REDIRECT}}, plus an {{ALE_AUTH_CONNECT}} guard. UDP and TCP flows are bound to the address of the target adapter, and blocked apps are stopped before any connection is created. No proxy server, loopback tunnel or packet-capture driver is involved.',
        ],
        bullets: [
          'Target adapter unreachable, disabled or without the required IPv4/IPv6 address? Bound apps are blocked rather than sent over the default route.',
          'A watchdog checks adapter availability roughly every 0.18 seconds and follows a changed IP address. Old sockets on the previous address stay blocked until the app reconnects.',
        ],
      },
      {
        id: 'split-routing',
        title: 'Split routing: bind apps to an adapter',
        paragraphs: [
          'Use split routing when one app should use a specific uplink while the rest of the system keeps its default route — for example, sending a game over USB tethering while your browser stays on Wi-Fi.',
        ],
        steps: [
          {
            title: 'Select the target adapter',
            desc: 'At the top of the Per-App Routing page, choose the adapter (Wi-Fi, Ethernet, USB tethering and others are listed). The card shows its address, live speed, a 60-second curve and cumulative traffic.',
          },
          {
            title: 'Add an application',
            desc: 'Drag an {{.exe}} or {{.lnk}} onto the bound-apps card, or use the add button. The chooser lists installed and running apps with search and All / Running / Installed filters; Browse opens the native Windows file dialog. Shortcuts resolve to the real executable.',
          },
          {
            title: 'Review related processes',
            desc: 'NetPicker scans the product\u2019s install directory (up to one or two levels up if needed) and adds related executables such as updaters and helpers, up to eight in total. Rows are collapsed under an “N related” pill — click it to expand, or act on a single related row.',
          },
          {
            title: 'Pick strict or compatible mode',
            desc: 'Strict (the default) rewrites wildcard and explicit unicast bindings, which is required for UDP apps such as games and messengers. Compatible rewrites wildcard bindings only; explicit non-target bindings are fail-closed rather than falling back.',
          },
          {
            title: 'Restart apps after changing rules',
            desc: 'New rules are live immediately, but sockets created before the change need a full app restart. Until then, strict mode blocks old source addresses instead of leaking them through the default adapter.',
          },
        ],
        note: 'The bound list only shows apps attached to the currently selected adapter. Apps bound to other adapters are hidden with a count in the card subtitle; switching adapters does not move existing bindings.',
      },
      {
        id: 'app-blocking',
        title: 'Blocking an app\u2019s internet',
        paragraphs: [
          'The App Blocking page cuts an application off from the network entirely — useful for distracting games, launchers, telemetry-heavy tools or testing how an app behaves offline.',
        ],
        bullets: [
          'Move an app from the local list to the blocked list, or add any {{.exe}} or {{.lnk}} with manual browse or drag and drop.',
          'Each blocked app becomes a zero-target strict rule. Existing TCP/UDP flows are aborted with {{FwpsFlowAbort0}}, and new connections are rejected at {{ALE_AUTH_CONNECT}}.',
          'Related processes are grouped automatically and shown as an “N related” pill; drag the main app back to restore the whole group, or restore a single related row on its own.',
          'Shared components such as {{winget.exe}} or {{WindowsPackageManagerServer.exe}} can affect other apps that use them — expand the group and restore just that row if needed.',
          'If the same app is both routed and blocked, the block wins. Unblocking it makes the existing routing rule active again.',
          'The list is saved to {{blocked_apps.json}} and restored the next time NetPicker runs.',
        ],
      },
      {
        id: 'monitoring',
        title: 'Traffic monitoring and cumulative totals',
        paragraphs: [
          'The adapter card shows live upload and download speed, a 60-second graph and cumulative bytes since NetPicker started tracking. Totals persist across restarts in {{traffic_stats.json}} and can be reset from the card without affecting rules or live speeds.',
        ],
        bullets: [
          'Per-app speed uses administrator-level TCP ESTATS and covers IPv4 TCP connections. Pure UDP, IPv6-only or idle connections may show 0 B/s even while routing works.',
          'Adapter speed and cumulative totals come from system interface counters.',
          'The live connections card lists active sockets for bound apps with local address, remote address and state.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: 'Tray, autostart and language',
        paragraphs: [
          'By default, closing the NetPicker window minimizes it to the system tray so rules keep running. Left-click or double-click the tray icon to reopen the window; right-click for Show window or Exit and release rules. If the minimize option is off, closing asks for confirmation and exits.',
        ],
        bullets: [
          'Exit clears the active kernel rules but keeps {{rules.json}}, {{blocked_apps.json}} and {{settings.json}}, so the next launch restores them.',
          'Enable Start with Windows to create the elevated logon task {{NetPickerAutostart}}, which launches NetPicker minimized to the tray.',
          'The interface language can be switched instantly among Simplified Chinese, English, Japanese, German, French, Spanish, Italian and Korean under Settings and is stored in {{settings.json}}.',
        ],
      },
      {
        id: 'data-files',
        title: 'Data files and backup',
        paragraphs: [
          'NetPicker stores its configuration under {{C:\\ProgramData\\NetPicker}}. Copy the JSON files to back up or migrate your rules; the driver keeps a persistent rules blob under {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}} on its own.',
        ],
        table: {
          headers: ['Path', 'Purpose'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', 'Split-routing rules, target adapter addresses, modes and related groups'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', 'Blocked apps and related-process groups'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', 'Tray, autostart and interface language preferences'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', 'Cumulative per-adapter upload and download bytes'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', 'Cache of extracted application icons'],
          ],
        },
      },
      {
        id: 'limitations',
        title: 'Known limitations and compatibility',
        paragraphs: ['NetPicker is a technical preview. Read these limits before relying on it for important work.'],
        bullets: [
          'Test-signed driver: Secure Boot must be off and Windows Test Mode on. Not suitable for sensitive, shared or company-managed computers.',
          'Shared rule budget: split routing and blocked apps share up to 512 kernel rules; related processes count toward the limit. When space runs out, the main app is kept and a warning is shown.',
          'UWP / AppContainer package identity matching is not implemented yet; UWP apps may not be routable or blockable.',
          'Per-app speed is limited to IPv4 TCP ESTATS; UDP and IPv6 per-app rates can display 0 B/s.',
          'Verified on Windows 10 22H2 and Windows 11 x64 only. Other Windows versions and ARM64 are untested.',
          'Anti-cheat or protected processes may refuse to run alongside a test-signed driver (for example, games that require Secure Boot).',
          'Binding applies to new connections; existing UDP flows created before the rule need an app restart to be rewritten.',
        ],
      },
      {
        id: 'from-source',
        title: 'Run and build from source',
        paragraphs: [
          'Developers can run NetPicker from source with Python 3.12 x64, PySide6 6.12, psutil and pywin32. The driver and helper are built with the Windows SDK/WDK and Visual Studio Build Tools; the full steps live in the repository documentation.',
        ],
        bullets: [
          'Clone the repository: {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          'Install dependencies with {{pip install -r requirements.txt}} and start the app with {{python netpicker_main.py}}.',
          'Use {{python netpicker_main.py --demo}} to explore the interface without touching the WFP driver.',
          'Packaging and driver-build details are in the repository README, {{docs/wfp-poc0-build.md}} and {{packaging/NetPicker.spec}}.',
        ],
      },
    ],
    cta: {
      title: 'Ready to try NetPicker?',
      lead: 'Download the test bundle or browse the source on GitHub.',
    },
  },

  faq: {
    seo: {
      title: 'NetPicker FAQ — Test-Signed Driver, Security, Installation & Limits',
      description:
        'Answers about NetPicker: why it needs Secure Boot off and Test Mode, safety, uninstall, supported Windows versions and apps, rule limits, data files and troubleshooting.',
      keywords:
        'NetPicker FAQ, NetPicker Secure Boot, test signed driver, per-app routing Windows help, ForceBindIP alternative FAQ, NetPicker uninstall',
    },
    hero: {
      eyebrow: 'FAQ',
      title: 'Frequently asked questions',
      lead: 'Straight answers about the test-signed driver, installation, routing behaviour, limitations and troubleshooting.',
    },
    items: [
      {
        q: 'What exactly does NetPicker do?',
        a: 'NetPicker binds chosen Windows applications to a specific network adapter with a WFP kernel driver, or blocks their internet access completely. Other applications keep using Windows\u2019 normal routing.',
      },
      {
        q: 'Is NetPicker free and open source?',
        a: 'Yes. NetPicker is released under the MIT License. Source code, design notes and releases are on GitHub at 1378059546/NetPicker-Windows-Per-App-Router.',
      },
      {
        q: 'Why does it need Secure Boot off and Windows Test Mode?',
        a: 'The kernel driver is signed with a local test certificate rather than a Microsoft-trusted signature. Windows only loads test-signed drivers when Secure Boot is disabled and Test Mode (testsigning) is enabled. A production release would need an EV code-signing certificate and Microsoft attestation/WHQL signing; the “Test Mode” desktop watermark is a normal side effect.',
      },
      {
        q: 'Is it safe to install on my main PC?',
        a: 'Only if you understand the trade-off: disabling Secure Boot and enabling Test Mode lowers the boot-time security baseline, and the proof-of-concept driver\u2019s I/O control permissions are still relatively permissive. Install it on a machine you own and trust — not on shared, company-managed or sensitive systems. If BitLocker is enabled, back up the recovery key or suspend protection before changing boot settings.',
      },
      {
        q: 'How do I uninstall NetPicker and restore my system?',
        a: 'Run {{2-卸载恢复.cmd}} from the NetPicker folder and restart when prompted. The script stops the app, removes the driver and helper services, deletes the test certificate and turns Test Mode off. You can then re-enable Secure Boot in BIOS. Rule files under {{C:\\ProgramData\\NetPicker}} are preserved; delete that folder manually for a clean removal.',
      },
      {
        q: 'Which Windows versions and apps are supported?',
        a: 'Windows 10 22H2 and Windows 11, 64-bit, with administrator rights — the configurations verified so far. Other Windows versions and ARM64 are untested. Classic Win32 apps started from an .exe can be added (games, browsers, messengers, launchers, updaters), and .lnk shortcuts resolve to their target executable. UWP / AppContainer apps, protected processes and anti-cheat that rejects test-signed drivers may not work.',
      },
      {
        q: 'Why does an app still use the old route after I change the adapter or mode?',
        a: 'Windows picks the outgoing interface when a socket connects. Rules changed afterwards apply to new connections, so fully quit and restart the app. Until it restarts, the kernel guard blocks sockets on the old source address instead of letting them fall back to the default adapter.',
      },
      {
        q: 'What happens when the target adapter disconnects or changes IP address?',
        a: 'Bound apps are blocked fail-closed — they never fall back to the default adapter. A watchdog running roughly every 0.18 seconds tracks adapter state and follows a new primary IP, restoring traffic once the adapter is reachable again. Restart the app to move existing connections to the new IP.',
      },
      {
        q: 'What does related-process grouping do?',
        a: 'When you add an app, NetPicker scans its install directory (and up to two parent levels if needed) for helper executables such as updaters or package-manager components, up to eight. They join as a group so a launcher and its helpers share one route or block. You can expand the group and remove or restore a single related process. Shared components such as winget.exe can affect other apps that use them.',
      },
      {
        q: 'Why does an app show 0 B/s while it is clearly online?',
        a: 'Per-app speed readings rely on Windows TCP ESTATS and cover IPv4 TCP connections only. Pure UDP, IPv6-only, idle or not-yet-connected apps can show 0 B/s even though routing is active. The adapter-level graph and totals always reflect overall interface traffic.',
      },
      {
        q: 'How many rules can I create, and where is my data stored?',
        a: 'Split routing and blocked apps share a limit of 512 kernel rules, and each related process consumes a slot. Rules, blocked apps, settings and traffic totals live as JSON files in {{C:\\ProgramData\\NetPicker}}. NetPicker has no cloud account and sends no telemetry.',
      },
      {
        q: 'Do I need Python or any runtime?',
        a: 'No. The downloadable bundle contains a self-contained NetPicker.exe plus the driver, helper service and install scripts. Python and PySide6 are only needed if you want to run or build from source.',
      },
      {
        q: 'Antivirus or SmartScreen warned me — is that expected?',
        a: 'Test-signed kernel drivers and single-file packaged apps often trigger reputation warnings. Verify the zip against the published SHA-256, and download only from the official GitHub repository. Add the extracted folder to your antivirus trust list; do not disable real-time protection system-wide.',
      },
      {
        q: 'Does installing NetPicker break other apps or my VPN?',
        a: 'Unbound apps are not affected by routing rules. Blocking an app can also affect processes in its related group, and a VPN or proxy that changes routing may interact with adapter selection. Quit NetPicker from the tray at any time to release all rules.',
      },
    ],
    more: {
      title: 'Still stuck or found a bug?',
      text: 'Search existing reports or open a new issue with your Windows version, NetPicker version and details from {{%TEMP%\\netpicker-qml.log}}.',
      link: 'Open an issue on GitHub',
    },
  },
};
