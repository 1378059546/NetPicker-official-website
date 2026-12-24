export default {
  meta: { name: '简体中文', short: '中文', htmlLang: 'zh-CN', ogLocale: 'zh_CN' },

  common: {
    skip: '跳到主要内容',
    nav: { home: '概览', download: '下载', guide: '使用指南', faq: '常见问题', github: 'GitHub 仓库' },
    actions: {
      download: '下载 Windows 版',
      downloadShort: '下载',
      guide: '阅读使用指南',
      source: '查看源码',
      release: '发行说明',
      backHome: '返回概览',
    },
    footer: {
      blurb: '面向 Windows 10 与 11 的内核级按应用分流与断网工具。',
      product: '产品',
      resources: '资源',
      project: '项目',
      links: {
        releases: '版本发布',
        readme: '文档',
        issues: '问题反馈',
        license: 'MIT 许可证',
        source: '源代码',
        compat: 'WFP 兼容性说明',
      },
      disclaimer:
        'NetPicker 是基于 MIT 许可证的开源软件。当前内核驱动为测试签名版本，仅适合个人测试；安装前请阅读安全说明。',
      rights: '© 2026 NetPicker 贡献者。',
    },
    ui: {
      menu: '打开菜单',
      close: '关闭菜单',
      toc: '本页目录',
      copy: '复制',
      copied: '已复制',
      version: '版本',
      testBadge: '测试签名',
      language: '语言',
      newTab: '在新标签页中打开',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Windows 按应用分流与断网工具',
      description:
        '开源 WFP 内核驱动，把每个 Windows 应用绑定到你指定的网络适配器，或彻底切断其网络。故障关闭（fail-closed）、无需代理、MIT 开源。',
      keywords:
        'NetPicker, Windows 按应用路由, 按应用分流, ForceBindIP 替代, 禁止应用联网 Windows, WFP 内核驱动, 应用绑定网卡, 分隧道',
    },
    hero: {
      badge: '开源 · MIT · v0.1.0-test',
      title: '为每个应用指定网络适配器。',
      accent: '或者，彻底切断它的网络。',
      lead:
        'NetPicker 通过 Windows 过滤平台（WFP）内核驱动，把每个应用绑定到你选择的网络适配器。一旦该适配器离线，被绑定的应用会以故障关闭（fail-closed）方式被阻断——绝不会悄悄回退到默认路由。',
      note: '测试签名驱动 · Windows 10 22H2 / 11 x64 · 需关闭安全启动并开启 Windows 测试模式',
      chips: ['按应用分流', '一键应用断网', 'TCP 与 UDP · IPv4 与 IPv6'],
      visual: {
        alt: 'NetPicker 深色桌面界面，显示已绑定到“以太网 2”的应用、实时速率及各适配器流量',
        target: '以太网 2',
        ip: '10.77.0.2',
        status: '故障关闭',
        blocked: '已阻断 2 个应用',
      },
    },
    stats: [
      { value: '512', label: '共享内核规则，用于路由与断网' },
      { value: '8', label: '每个应用自动归组的关联进程上限' },
      { value: '0.18s', label: '适配器或 IP 变化后的看门狗检查间隔' },
      { value: 'MIT', label: '免费且开源' },
    ],
    problem: {
      eyebrow: '为什么选择 NetPicker',
      title: '默认路由，不该替你决定一切。',
      lead:
        '笔记本、双宽带、USB 网络共享——同时在线两张网早已是常态。Windows 的标准路由只会把所有流量交给默认网关，而多数工具只能解决其中一部分问题。',
      points: [
        {
          title: '两张网，却只有一个默认网关',
          desc: '工作流量、游戏和下载默认都走同一条路，除非应用主动配合。Windows 并没有简单的按应用切换网卡的开关。',
        },
        {
          title: '代理只对“配合”的应用有效',
          desc: '许多游戏、即时通讯和更新程序会无视系统代理和 SOCKS 设置。代理还会多出一跳，也就多一个故障点。',
        },
        {
          title: '简单绑定，一断就漏',
          desc: '当网卡掉线时，仅挂钩套接字调用的工具可能悄悄回退到默认接口。NetPicker 始终故障关闭——要么被阻断，绝不泄漏。',
        },
      ],
    },
    features: {
      eyebrow: '核心特性',
      title: '在内核中强制执行路由与断网',
      lead:
        '不用代理、不用回环隧道、不靠轮询维持规则。NetPicker 工作在 Windows 过滤平台层，位于应用自身之下。',
      items: [
        {
          icon: 'route',
          title: '内核级分流',
          desc: '{{ALE_BIND_REDIRECT}} 与 {{ALE_CONNECT_REDIRECT}} 在内核中改写流绑定和 TCP 连接。严格模式同样处理自行绑定到本地适配器的 UDP 应用。',
        },
        {
          icon: 'shield',
          title: '网卡故障时故障关闭',
          desc: '适配器离线、被禁用或缺少某个地址族？只有被绑定的应用会被阻断——它们要么走目标适配器，要么什么都走不了；其他应用不受影响。',
        },
        {
          icon: 'block',
          title: '一键断网',
          desc: '把应用拖入阻断列表即可彻底切断其网络。零目标严格规则配合 {{FwpsFlowAbort0}} 中止已有 TCP/UDP 流，并拦截新连接。',
        },
        {
          icon: 'layers',
          title: '关联进程自动归组',
          desc: '同一安装目录下的更新程序、辅助程序和包管理器组件（最多 8 个）会自动成组。你可以折叠它们、整体迁移，或单独操作某个进程。',
        },
        {
          icon: 'chart',
          title: '实时流量与连接',
          desc: '查看按应用速率、适配器实时吞吐（含 60 秒曲线）、活动套接字，以及重启后仍保留的各适配器累计流量。',
        },
        {
          icon: 'sliders',
          title: '严格/兼容模式，托盘常驻',
          desc: '每条规则可切换严格或兼容模式，支持关闭到系统托盘、开机自启，界面提供简体中文、English、日本語、Deutsch、Français、Español、Italiano 和 한국어。',
        },
      ],
    },
    how: {
      eyebrow: '使用流程',
      title: '从安装到第一条规则，只需几分钟',
      steps: [
        {
          title: '选择目标适配器',
          desc: '选择 Wi-Fi、以太网、USB 共享网络的手机或其他网卡。NetPicker 会持续跟踪其地址族与主 IP 的变更。',
        },
        {
          title: '添加要路由的应用',
          desc: '拖入 .exe 或快捷方式，或在内置选择器中挑选正在运行和已安装的应用。关联进程会自动一并加入。',
        },
        {
          title: '规则立即生效',
          desc: '每个应用会立刻绑定到所选适配器。已有套接字需要重启应用才能应用新规则——在此之前也绝不会经默认路由泄漏。',
        },
        {
          title: '最小化到托盘，持续防护',
          desc: '把 NetPicker 隐藏到系统托盘，规则继续运行。随时退出即可释放全部内核规则，同时保留你的配置。',
        },
      ],
    },
    screens: {
      eyebrow: '界面截图',
      title: '专注的深色控制台，管理你的每条路由',
      lead: '所有功能浓缩在三个界面：分流、应用断网与设置。',
      items: [
        {
          key: 'split',
          title: '按应用分流',
          caption: '绑定到所选适配器的应用，以及模式、实时速率、适配器累计流量和活动连接。',
        },
        {
          key: 'picker',
          title: '添加应用',
          caption: '搜索已安装和运行中的应用、多选，或浏览任意 .exe / .lnk 文件。',
        },
        {
          key: 'block',
          title: '应用断网',
          caption: '把应用移到阻断列表，立即中止已有连接并阻止新连接。',
        },
      ],
      languageNote:
        '截图展示英文、简体中文或日文界面（视可用版本而定）；应用界面支持简体中文、English、日本語、Deutsch、Français、Español、Italiano 和 한국어 共 8 种语言。',
    },
    compare: {
      eyebrow: '对比',
      title: '现代化的 ForceBindIP 替代方案',
      lead:
        'ForceBindIP 开创了 Windows 按应用绑定网卡的先河。NetPicker 则为双栈的 Windows 10 与 11 而生，具备内核级强制执行、自动归组与内置断网功能。',
      cols: ['能力', 'NetPicker', 'ForceBindIP', '代理 / 按应用 VPN'],
      rows: [
        { label: '规则在哪里执行', np: 'WFP 内核驱动', fb: '用户态 DLL 注入', proxy: '应用或代理层' },
        { label: 'TCP 与 UDP 应用', np: '两者皆可，内核中改写', fb: '取决于应用', proxy: '仅限支持代理的应用' },
        { label: 'IPv4 与 IPv6', np: '两者均支持', fb: '并非重点', proxy: '因产品而异' },
        { label: '所选网卡掉线时', np: '故障关闭——被绑定应用被阻断', fb: '没有故障关闭保证', proxy: '通常会回退放行' },
        { label: '阻断应用联网', np: '内置，可中止已有连接', fb: '不包含', proxy: '目标不同' },
        { label: '关联进程', np: '自动归组，最多 8 个', fb: '需手动逐个添加路径', proxy: '视是否支持按应用而定' },
        { label: '许可证与源码', np: 'MIT，完全开源', fb: '免费但闭源', proxy: '大多为专有软件' },
      ],
      note: '以上对比依据 ForceBindIP 截至 2026 年 12 月的公开文档与信息。代理与 VPN 的行为因产品而异。',
    },
    safety: {
      title: '测试签名驱动——请先了解代价',
      body:
        'NetPicker 的内核驱动使用本地测试证书签名，而非微软签名。只有在关闭安全启动并开启测试模式时，Windows 才会加载它。这会切实改变电脑的安全状态，因此请仅在你自己拥有并信任的电脑上安装。',
      points: [
        '必须关闭安全启动并启用 Windows 测试模式；桌面会出现“测试模式”水印。',
        '不适合共享电脑、公司管理的设备或敏感机器，也不适合不便重启的 BitLocker 环境。',
        '技术预览：尚不支持 UWP 应用，驱动也未通过 WHQL 认证。',
      ],
      link: '阅读安全相关常见问题',
    },
    cta: {
      title: '掌控你的每一条路由。',
      lead: '下载测试版，几分钟内绑定第一个应用；想深入了解时，再阅读使用指南。',
      note: '基于 MIT 许可证免费开源 · Windows 10 22H2 / 11 x64。',
    },
  },

  download: {
    seo: {
      title: '下载 NetPicker v0.1.0-test — Windows 按应用路由与断网工具',
      description:
        '下载适用于 Windows 10/11 x64 的 NetPicker 测试整合包：WFP 内核驱动、桌面应用、安装与卸载脚本。173 MiB，MIT 开源。请核对 SHA-256 与系统要求。',
      keywords:
        'NetPicker 下载, ForceBindIP 替代下载, Windows 按应用路由下载, 分流软件, 禁止应用联网 Windows, WFP 驱动下载',
    },
    hero: {
      eyebrow: '下载',
      title: '下载 NetPicker Windows 版',
      lead:
        '最新测试版已打包全部所需组件——无需 Python、无需运行时、无需安装向导。解压文件夹，运行安装脚本并重启一次即可。',
    },
    card: {
      tag: '最新测试版 · 测试签名',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '2026 年 12 月 21 日',
      description:
        '完整便携包：NetPicker 桌面应用、WFP 内核驱动及测试证书、辅助服务、安装与卸载脚本，以及用户指南。',
      primary: '下载 .zip · 173 MiB',
      secondary: '在 GitHub Releases 查看',
      hashLabel: 'SHA-256',
      details: [
        { k: '版本', v: 'v0.1.0-test' },
        { k: '文件大小', v: '181,726,909 字节（173 MiB）' },
        { k: '平台', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: '许可证', v: 'MIT' },
        { k: '发布日期', v: '2026 年 12 月 21 日' },
        { k: '源码提交', v: 'e277870' },
      ],
      checksumLink: 'GitHub 上的 SHA256SUMS.txt',
      sourceLink: '在 GitHub 浏览源代码',
      warning:
        '测试签名驱动：安装需关闭安全启动并启用 Windows 测试模式。下载或安装前，请先阅读系统要求与安全说明。',
    },
    checksum: {
      title: '校验下载文件',
      text: '将下载的 zip 的 SHA-256 哈希与下方数值或发行页的 SHA256SUMS.txt 进行比对。可在 PowerShell 中运行：',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: '安装之前',
      items: [
        'Windows 10 22H2 或 Windows 11，64 位，并拥有管理员账户。',
        '在 BIOS/UEFI 中关闭安全启动——否则 Windows 不会加载测试签名驱动。',
        '若启用了 BitLocker 或设备加密：先备份恢复密钥或暂停保护。更改启动设置可能会要求输入恢复密钥。',
        '请使用你自己拥有并信任的电脑——不要装在共享、公司管理或敏感设备上。',
        '杀毒软件可能会对测试驱动或单文件应用发出警告。请信任解压后的文件夹，而不是关闭杀毒软件。',
      ],
    },
    install: {
      eyebrow: '安装步骤',
      title: '五步完成安装',
      steps: [
        {
          title: '解压完整文件夹',
          desc: '将 NetPicker-friend-test.zip 解压到固定位置，例如 {{D:\\NetPicker}}。请保留所有文件在一起，不要只复制 {{NetPicker.exe}}。',
        },
        {
          title: '关闭安全启动',
          desc: '重启并进入 BIOS/UEFI（通常为 F2、Del、F10 或 Esc）。在 Security 或 Boot 中把 Secure Boot 设为 Disabled，保存后重新启动进入 Windows。',
        },
        {
          title: '运行 {{1-安装测试版.cmd}}',
          desc: '双击第一个脚本并在 UAC 提示中确认。它会信任测试证书、启用 Windows 测试模式，并询问是否重启。',
        },
        {
          title: '重启后再次运行',
          desc: '重启完成后，再次双击 {{1-安装测试版.cmd}}。它会注册并启动驱动和辅助服务，然后打开 NetPicker。',
        },
        {
          title: '添加第一个应用',
          desc: '选择目标适配器，添加一个应用，并确认其流量确实经过你选择的网卡。桌面出现“测试模式”水印属于正常现象。',
        },
      ],
      note: '启用测试模式后，桌面会一直显示“测试模式”水印。驱动安装期间请勿重新开启安全启动。',
    },
    uninstall: {
      title: '卸载并恢复 Windows',
      text: '双击 NetPicker 文件夹中的 {{2-卸载恢复.cmd}}。它会停止 NetPicker、移除驱动和筛选器服务、删除测试证书并关闭测试模式。之后重启 Windows，可选择在 BIOS 中重新开启安全启动。{{C:\\ProgramData\\NetPicker}} 中保存的规则文件会保留。',
    },
    req: {
      eyebrow: '系统要求',
      title: '系统要求',
      rows: [
        { k: '操作系统', v: 'Windows 10 22H2 或 Windows 11，64 位（两者均已验证；其他版本及 ARM64 未测试）' },
        { k: '处理器', v: 'x64 处理器' },
        { k: '权限', v: '带 UAC 的管理员账户' },
        { k: '启动与签名', v: '关闭安全启动；启用 Windows 测试模式（testsigning）' },
        { k: '磁盘', v: '解压后约 180 MB，需放在固定路径' },
        { k: 'Python', v: '最终用户无需安装——应用和辅助程序已打包' },
      ],
      note: '想从源码构建？开发者所需环境列在使用指南中。',
    },
    cta: {
      title: '装好了？来学习如何路由和断网应用。',
      lead: '指南涵盖分流模式、关联进程分组、流量监控、数据文件与卸载。',
    },
  },

  guide: {
    seo: {
      title: 'NetPicker 使用指南 — Windows 按应用路由与应用断网',
      description:
        '如何在 Windows 上使用 NetPicker：通过 WFP 将应用绑定到网络适配器、阻断应用联网，了解严格与兼容模式、数据文件及已知限制。',
      keywords:
        'NetPicker 指南, Windows 按应用路由教程, 应用绑定网卡, 禁止应用联网 Windows, ForceBindIP 替代指南, WFP 分流',
    },
    hero: {
      eyebrow: '使用指南',
      title: '按应用路由与断网，一步一步教你',
      lead:
        '从首次启动到高级行为：NetPicker 如何路由流量、规则如何生效、数据存放在哪里，以及测试版有哪些预期表现。',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'NetPicker 的工作原理',
        paragraphs: [
          'NetPicker 由两部分组成：Qt Quick 桌面界面，以及 Windows 过滤平台（WFP）内核驱动和一个轻量辅助服务。当你把应用添加到目标适配器或阻断列表时，规则会被合并并下发到驱动，立即生效。',
          '分流通过 WFP 的 {{ALE_BIND_REDIRECT}} 与 {{ALE_CONNECT_REDIRECT}} 重定向回调实现，并辅以 {{ALE_AUTH_CONNECT}} 守卫。UDP 和 TCP 流会被绑定到目标适配器的地址，被阻断的应用则在任何连接建立之前就被拦下。整个过程不涉及代理服务器、回环隧道或抓包驱动。',
        ],
        bullets: [
          '目标适配器不可达、被禁用或缺少所需的 IPv4/IPv6 地址？被绑定的应用会被阻断，而不是走默认路由。',
          '看门狗约每 0.18 秒检查一次适配器可用性并跟随 IP 变化。使用旧地址的旧套接字会持续被阻断，直到应用重新连接。',
        ],
      },
      {
        id: 'split-routing',
        title: '分流：把应用绑定到网卡',
        paragraphs: [
          '当某个应用需要走特定出口，而系统其余部分保持默认路由时，就适合使用分流——例如让游戏走 USB 共享网络，而浏览器继续使用 Wi-Fi。',
        ],
        steps: [
          {
            title: '选择目标适配器',
            desc: '在“按应用路由”页面顶部选择适配器（列表包含 Wi-Fi、以太网、USB 网络共享等）。卡片会显示其地址、实时速率、60 秒曲线和累计流量。',
          },
          {
            title: '添加应用',
            desc: '把 {{.exe}} 或 {{.lnk}} 拖到“已绑定应用”卡片上，或点击添加按钮。选择器会列出已安装和正在运行的应用，支持搜索及“全部 / 运行中 / 已安装”筛选；“浏览”会打开 Windows 原生文件对话框。快捷方式会解析到真实可执行文件。',
          },
          {
            title: '检查关联进程',
            desc: 'NetPicker 会扫描应用的安装目录（必要时向上回溯一到两级），自动加入更新程序、辅助程序等关联可执行文件，最多共 8 个。它们会折叠在“N 个关联”标签下——点击可展开，也可以只操作某一个关联项。',
          },
          {
            title: '选择严格或兼容模式',
            desc: '严格模式（默认）会改写通配符和显式单播绑定，UDP 应用（如游戏和即时通讯）必须使用此模式。兼容模式只改写通配符绑定；显式的非目标绑定会被故障关闭，而不是回退。',
          },
          {
            title: '修改规则后重启应用',
            desc: '新规则立即生效，但在修改前已建立的套接字需要完全重启应用才能应用新规则。在此之前，严格模式会阻断旧源地址，而不是让它们经默认适配器泄漏。',
          },
        ],
        note: '已绑定列表只显示绑定到当前所选适配器的应用。绑定到其他适配器的应用会被隐藏，并在卡片副标题中显示数量；切换适配器不会移动已有绑定。',
      },
      {
        id: 'app-blocking',
        title: '阻断应用联网',
        paragraphs: [
          '“应用断网”页面可以彻底切断某个应用的网络——适用于让人分心的游戏、启动器、遥测频繁的工具，或用来测试应用离线时的表现。',
        ],
        bullets: [
          '把应用从本地列表移到阻断列表，或通过手动浏览、拖放添加任意 {{.exe}} 或 {{.lnk}}。',
          '每个被阻断的应用都会成为一条零目标严格规则。已有的 TCP/UDP 流会被 {{FwpsFlowAbort0}} 中止，新连接会在 {{ALE_AUTH_CONNECT}} 被拒绝。',
          '关联进程会自动成组，并显示为“N 个关联”标签；把主应用拖回来可恢复整组，也可以单独恢复某个关联项。',
          '像 {{winget.exe}} 或 {{WindowsPackageManagerServer.exe}} 这样的共享组件可能会影响使用它们的其他应用——必要时展开分组，只恢复那一项。',
          '如果同一个应用既被路由又被阻断，以阻断为准。解除阻断后，原有的路由规则会重新生效。',
          '列表保存在 {{blocked_apps.json}} 中，NetPicker 下次运行时会自动恢复。',
        ],
      },
      {
        id: 'monitoring',
        title: '流量监控与累计统计',
        paragraphs: [
          '适配器卡片显示实时上传/下载速率、60 秒曲线以及开始统计以来的累计字节数。累计值会跨重启保存在 {{traffic_stats.json}} 中，可在卡片上重置，不影响规则或实时速率。',
        ],
        bullets: [
          '按应用速率依赖管理员级 TCP ESTATS，仅覆盖 IPv4 TCP 连接。纯 UDP、仅 IPv6 或空闲连接即使路由生效，也可能显示 0 B/s。',
          '适配器速率和累计流量来自系统接口计数器。',
          '“活动连接”卡片列出已绑定应用的当前套接字，包括本地地址、远程地址和状态。',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: '系统托盘、开机自启与界面语言',
        paragraphs: [
          '默认情况下，关闭 NetPicker 窗口会将其最小化到系统托盘，规则继续运行。左键单击或双击托盘图标可重新打开窗口；右键可“显示窗口”或“退出”并释放规则。如果关闭了最小化选项，关闭时会要求确认并退出。',
        ],
        bullets: [
          '退出会清除活动内核规则，但保留 {{rules.json}}、{{blocked_apps.json}} 和 {{settings.json}}，下次启动时自动恢复。',
          '启用“随 Windows 启动”会创建提权登录任务 {{NetPickerAutostart}}，以最小化到托盘的方式启动 NetPicker。',
          '界面语言可在设置中即时切换简体中文、English、日本語、Deutsch、Français、Español、Italiano 和 한국어，并保存到 {{settings.json}}。',
        ],
      },
      {
        id: 'data-files',
        title: '数据文件与备份',
        paragraphs: [
          'NetPicker 将配置存放在 {{C:\\ProgramData\\NetPicker}} 下。复制这些 JSON 文件即可备份或迁移规则；驱动自身则在 {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}} 中保存一份持久化规则块。',
        ],
        table: {
          headers: ['路径', '用途'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', '分流规则、目标适配器地址、模式及关联进程分组'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', '被阻断的应用及关联进程分组'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', '托盘、自启与界面语言偏好'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', '各适配器累计上传与下载字节数'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', '已提取应用图标的缓存'],
          ],
        },
      },
      {
        id: 'limitations',
        title: '已知限制与兼容性',
        paragraphs: ['NetPicker 目前是技术预览版。在依赖它处理重要工作之前，请先了解以下限制。'],
        bullets: [
          '测试签名驱动：必须关闭安全启动并开启 Windows 测试模式。不适合敏感、共享或公司管理的电脑。',
          '共享规则额度：分流与断网应用共用最多 512 条内核规则，关联进程同样占用额度。额度用尽时会保留主应用并显示警告。',
          '尚未实现 UWP / AppContainer 包标识匹配；UWP 应用可能无法路由或断网。',
          '按应用速率仅限 IPv4 TCP ESTATS；UDP 和 IPv6 的按应用速率可能显示 0 B/s。',
          '仅在 Windows 10 22H2 和 Windows 11 x64 上验证，其他 Windows 版本及 ARM64 未经过测试。',
          '反作弊或受保护进程可能拒绝与测试签名驱动同时运行（例如要求开启安全启动的游戏）。',
          '绑定仅对新连接生效；规则建立前已存在的 UDP 流需要重启应用才能被改写。',
        ],
      },
      {
        id: 'from-source',
        title: '从源码运行与构建',
        paragraphs: [
          '开发者可以使用 Python 3.12 x64、PySide6 6.12、psutil 和 pywin32 从源码运行 NetPicker。驱动和辅助服务使用 Windows SDK/WDK 和 Visual Studio Build Tools 构建；完整步骤见仓库文档。',
        ],
        bullets: [
          '克隆仓库：{{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          '安装依赖 {{pip install -r requirements.txt}}，然后用 {{python netpicker_main.py}} 启动应用。',
          '使用 {{python netpicker_main.py --demo}} 可在不接触 WFP 驱动的情况下浏览界面。',
          '打包与驱动构建细节见仓库 README、{{docs/wfp-poc0-build.md}} 和 {{packaging/NetPicker.spec}}。',
        ],
      },
    ],
    cta: {
      title: '准备好试用 NetPicker 了吗？',
      lead: '下载测试整合包，或在 GitHub 上浏览源代码。',
    },
  },

  faq: {
    seo: {
      title: 'NetPicker 常见问题 — 测试签名驱动、安全性、安装与限制',
      description:
        '关于 NetPicker 的解答：为何需要关闭安全启动并开启测试模式、安全性、卸载、支持的 Windows 版本与应用、规则上限、数据文件以及故障排查。',
      keywords:
        'NetPicker 常见问题, NetPicker 安全启动, 测试签名驱动, Windows 按应用路由帮助, ForceBindIP 替代常见问题, NetPicker 卸载',
    },
    hero: {
      eyebrow: '常见问题',
      title: '常见问题解答',
      lead: '关于测试签名驱动、安装、路由行为、限制与故障排查的直接回答。',
    },
    items: [
      {
        q: 'NetPicker 到底能做什么？',
        a: 'NetPicker 通过 WFP 内核驱动把选定的 Windows 应用绑定到特定网络适配器，或彻底阻断其网络访问。其他应用继续使用 Windows 的正常路由。',
      },
      {
        q: 'NetPicker 免费且开源吗？',
        a: '是的。NetPicker 基于 MIT 许可证发布。源代码、设计说明与发行版本都在 GitHub 的 1378059546/NetPicker-Windows-Per-App-Router。',
      },
      {
        q: '为什么需要关闭安全启动并开启 Windows 测试模式？',
        a: '内核驱动使用本地测试证书签名，而非微软信任的签名。只有在关闭安全启动并开启测试模式（testsigning）时，Windows 才会加载测试签名驱动。正式发布版本需要 EV 代码签名证书以及微软的证明/WHQL 签名；桌面的“测试模式”水印是正常的副作用。',
      },
      {
        q: '把它装在主力电脑上安全吗？',
        a: '只有在你清楚代价的前提下才可以：关闭安全启动并开启测试模式会降低启动时的安全基线，而且这个概念验证驱动的 IOCTL 权限仍然相对宽松。请安装在你拥有并信任的机器上——不要装在共享、公司管理或敏感系统上。如果启用了 BitLocker，修改启动设置前请备份恢复密钥或暂停保护。',
      },
      {
        q: '如何卸载 NetPicker 并恢复系统？',
        a: '在 NetPicker 文件夹中运行 {{2-卸载恢复.cmd}}，按提示重启。脚本会停止应用、移除驱动和辅助服务、删除测试证书并关闭测试模式。之后可在 BIOS 中重新开启安全启动。{{C:\\ProgramData\\NetPicker}} 下的规则文件会保留；如需彻底清除，请手动删除该文件夹。',
      },
      {
        q: '支持哪些 Windows 版本和应用？',
        a: 'Windows 10 22H2 与 Windows 11，64 位，并需要管理员权限——这是目前验证过的组合。其他 Windows 版本和 ARM64 尚未测试。可以添加通过 .exe 启动的传统 Win32 应用（游戏、浏览器、即时通讯、启动器、更新程序），.lnk 快捷方式会解析到目标可执行文件。UWP / AppContainer 应用、受保护进程以及拒绝测试签名驱动的反作弊程序可能无法使用。',
      },
      {
        q: '为什么更换适配器或模式后，应用仍走旧路由？',
        a: 'Windows 在套接字连接时确定出口接口。之后修改的规则只对新连接生效，因此请完全退出并重启应用。在重启之前，内核守卫会阻断旧源地址上的套接字，避免它们回退到默认适配器。',
      },
      {
        q: '目标适配器断开或 IP 地址变化时会发生什么？',
        a: '被绑定的应用会故障关闭——绝不会回退到默认适配器。大约每 0.18 秒运行一次的看门狗会跟踪适配器状态并跟随新的主 IP，适配器恢复可达后自动恢复通信。要把已有连接迁移到新 IP，请重启应用。',
      },
      {
        q: '关联进程分组有什么作用？',
        a: '添加应用时，NetPicker 会扫描其安装目录（必要时向上两级）寻找更新程序或包管理器组件等辅助可执行文件，最多 8 个。它们会作为一个组加入，让启动器与其辅助程序共用同一条路由或同一个阻断规则。你可以展开分组，移除或单独恢复某个关联进程。像 winget.exe 这样的共享组件可能会影响使用它的其他应用。',
      },
      {
        q: '为什么应用明明在线，却显示 0 B/s？',
        a: '按应用速率读取依赖 Windows TCP ESTATS，且只覆盖 IPv4 TCP 连接。纯 UDP、仅 IPv6、空闲或尚未建立连接的应用即使路由生效，也可能显示 0 B/s。适配器级别的曲线与累计值始终反映接口整体流量。',
      },
      {
        q: '最多可以创建多少条规则？数据存放在哪里？',
        a: '分流与断网应用共用 512 条内核规则的上限，每个关联进程也占用一个额度。规则、阻断应用、设置和流量累计值以 JSON 文件形式保存在 {{C:\\ProgramData\\NetPicker}} 中。NetPicker 没有云端账户，也不发送任何遥测数据。',
      },
      {
        q: '需要安装 Python 或其他运行时吗？',
        a: '不需要。下载包内含独立的 NetPicker.exe，以及驱动、辅助服务和安装脚本。只有从源码运行或构建时才需要 Python 和 PySide6。',
      },
      {
        q: '杀毒软件或 SmartScreen 发出了警告——这正常吗？',
        a: '测试签名的内核驱动和单文件打包应用经常触发信誉警告。请用公布的 SHA-256 校验 zip，并只从官方 GitHub 仓库下载。将解压后的文件夹加入杀毒软件信任列表，不要全局关闭实时保护。',
      },
      {
        q: '安装 NetPicker 会影响其他应用或我的 VPN 吗？',
        a: '未绑定的应用不受路由规则影响。阻断某个应用也可能影响其关联组中的进程；会改变路由的 VPN 或代理可能与适配器选择产生交互。你可以随时从托盘退出 NetPicker，释放全部规则。',
      },
    ],
    more: {
      title: '还有问题，或发现了 Bug？',
      text: '搜索已有反馈，或新建议题，并附上你的 Windows 版本、NetPicker 版本和 {{%TEMP%\\netpicker-qml.log}} 中的信息。',
      link: '在 GitHub 上提交 Issue',
    },
  },
};
