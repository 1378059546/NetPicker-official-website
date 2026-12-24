export default {
  meta: { name: '한국어', short: 'KO', htmlLang: 'ko', ogLocale: 'ko_KR' },

  common: {
    skip: '본문으로 건너뛰기',
    nav: { home: '개요', download: '다운로드', guide: '가이드', faq: 'FAQ', github: 'GitHub 저장소' },
    actions: {
      download: 'Windows용 다운로드',
      downloadShort: '다운로드',
      guide: '가이드 읽기',
      source: '소스 코드 보기',
      release: '릴리스 노트',
      backHome: '개요로 돌아가기',
    },
    footer: {
      blurb: 'Windows 10 및 11을 위한 커널 수준 앱별 분할 라우팅과 인터넷 차단.',
      product: '제품',
      resources: '리소스',
      project: '프로젝트',
      links: {
        releases: '릴리스',
        readme: '문서',
        issues: '이슈 트래커',
        license: 'MIT 라이선스',
        source: '소스 코드',
        compat: 'WFP 호환성 노트',
      },
      disclaimer:
        'NetPicker는 MIT 라이선스의 오픈 소스 소프트웨어입니다. 현재 커널 드라이버는 테스트 서명되어 있으며 개인 테스트용입니다. 설치 전에 보안 노트를 확인하세요.',
      rights: '© 2026 NetPicker 기여자.',
    },
    ui: {
      menu: '메뉴 열기',
      close: '메뉴 닫기',
      toc: '이 페이지의 목차',
      copy: '복사',
      copied: '복사됨',
      version: '버전',
      testBadge: '테스트 서명',
      language: '언어',
      newTab: '새 탭에서 열림',
    },
  },

  home: {
    seo: {
      title: 'NetPicker — Windows 앱별 분할 라우팅 및 인터넷 차단',
      description:
        '각 Windows 앱을 선택한 네트워크 어댑터에 연결하거나 인터넷을 완전히 차단하는 오픈 소스 WFP 커널 드라이버. Fail-closed, 프록시 없음, MIT 라이선스.',
      keywords:
        'NetPicker, Windows 앱별 라우팅, 앱별 분할 라우팅, ForceBindIP 대안, Windows 앱 인터넷 차단, WFP 커널 드라이버, 앱을 네트워크 어댑터에 연결, 분할 터널링',
    },
    hero: {
      badge: '오픈 소스 · MIT · v0.1.0-test',
      title: '모든 앱의 네트워크 어댑터를 직접 고르세요.',
      accent: '아니면 인터넷을 완전히 끊으세요.',
      lead:
        'NetPicker는 Windows Filtering Platform(WFP) 커널 드라이버로 각 애플리케이션을 선택한 어댑터에 연결합니다. 그 어댑터가 오프라인이 되면 연결된 앱은 fail-closed로 차단되며 기본 경로로 조용히 되돌아가지 않습니다.',
      note: '테스트 서명 드라이버 · Windows 10 22H2 / 11 x64 · Secure Boot 끄기 및 Windows 테스트 모드 필요',
      chips: ['앱별 분할 라우팅', '클릭 한 번으로 앱 차단', 'TCP & UDP · IPv4 & IPv6'],
      visual: {
        alt: 'Ethernet 2에 연결된 앱, 실시간 속도 및 어댑터별 트래픽을 보여주는 NetPicker의 어두운 데스크톱 화면',
        target: 'Ethernet 2',
        ip: '10.77.0.2',
        status: 'Fail-closed',
        blocked: '앱 2개 차단됨',
      },
    },
    stats: [
      { value: '512', label: '라우팅과 차단이 공유하는 커널 규칙' },
      { value: '8', label: '앱별로 함께 묶이는 관련 프로세스' },
      { value: '0.18s', label: '어댑터 또는 IP 변경 후 워치독 주기' },
      { value: 'MIT', label: '무료 및 오픈 소스' },
    ],
    problem: {
      eyebrow: 'NetPicker가 필요한 이유',
      title: '기본 경로가 당신 대신 결정하게 두지 마세요.',
      lead:
        '노트북, 이중 초고속 인터넷, USB 테더링 덕분에 이제 두 개의 네트워크를 동시에 쓰는 일이 흔합니다. Windows 기본 라우팅은 모든 트래픽을 기본 게이트웨이로 보내고, 대부분의 도구는 문제의 일부만 해결합니다.',
      points: [
        {
          title: '네트워크는 둘, 기본 게이트웨이는 하나',
          desc: '앱이 협조하지 않으면 업무 트래픽, 게임, 다운로드가 모두 같은 길을 갑니다. Windows에는 간단한 앱별 어댑터 전환 기능이 없습니다.',
        },
        {
          title: '프록시는 협조적인 앱만 다룹니다',
          desc: '많은 게임, 메신저, 업데이터가 시스템 프록시와 SOCKS 설정을 무시합니다. 프록시는 홉과 장애 지점도 하나 더 늘립니다.',
        },
        {
          title: '단순한 바인딩은 장애 시 유출됩니다',
          desc: '어댑터가 끊기면 소켓 호출만 가로채는 도구는 기본 인터페이스로 되돌아갈 수 있습니다. NetPicker는 fail-closed를 유지합니다. 차단될 뿐 유출되지 않습니다.',
        },
      ],
    },
    features: {
      eyebrow: '기능',
      title: '커널에서 강제되는 라우팅과 차단',
      lead:
        '규칙을 강제하기 위한 프록시, 루프백 터널, 폴링이 없습니다. NetPicker는 애플리케이션보다 아래 계층인 Windows Filtering Platform에서 동작합니다.',
      items: [
        {
          icon: 'route',
          title: '커널 수준 분할 라우팅',
          desc: '{{ALE_BIND_REDIRECT}}와 {{ALE_CONNECT_REDIRECT}}가 커널에서 흐름 바인딩과 TCP 연결을 다시 씁니다. 엄격 모드는 로컬 어댑터에 스스로 바인딩하는 UDP 앱도 처리합니다.',
        },
        {
          icon: 'shield',
          title: '어댑터 장애 시 Fail-closed',
          desc: '어댑터가 오프라인, 비활성화 되었거나 주소 체계가 없나요? 연결된 앱만 차단되어 대상 어댑터를 쓰거나 아무것도 쓰지 않습니다. 연결되지 않은 앱은 계속 작동합니다.',
        },
        {
          icon: 'block',
          title: '클릭 한 번으로 인터넷 차단',
          desc: '앱을 차단 목록에 넣으면 인터넷이 완전히 끊깁니다. 대상이 없는 엄격 규칙과 {{FwpsFlowAbort0}}가 기존 TCP/UDP 흐름을 끊고 새 흐름을 차단합니다.',
        },
        {
          icon: 'layers',
          title: '관련 프로세스 자동 그룹화',
          desc: '같은 설치 폴더에 있는 업데이터, 도우미, 패키지 관리자 구성 요소(최대 8개)가 한 그룹으로 묶입니다. 접거나 그룹 전체를 옮기거나 한 프로세스만 다룰 수 있습니다.',
        },
        {
          icon: 'chart',
          title: '실시간 트래픽과 연결',
          desc: '앱별 속도, 60초 그래프가 있는 어댑터 처리량, 활성 소켓, 재시작 후에도 유지되는 어댑터별 누적량을 확인하세요.',
        },
        {
          icon: 'sliders',
          title: '엄격, 호환, 그리고 트레이 지원',
          desc: '규칙마다 엄격 또는 호환 모드로 전환하고, 시스템 트레이로 닫고, Windows 시작 시 실행하며, 인터페이스를 중국어 간체, 영어, 일본어, 독일어, 프랑스어, 스페인어, 이탈리아어 또는 한국어로 사용하세요.',
        },
      ],
    },
    how: {
      eyebrow: '작동 방식',
      title: '설치부터 첫 규칙까지 몇 분이면 충분합니다',
      steps: [
        {
          title: '대상 어댑터 선택',
          desc: 'Wi-Fi, Ethernet, USB 테더링 휴대폰 또는 다른 NIC를 선택하세요. NetPicker는 주소 체계와 기본 IP가 바뀌는 것을 추적합니다.',
        },
        {
          title: '라우팅할 앱 추가',
          desc: '.exe나 바로 가기를 끌어다 놓거나, 내장 선택기에서 실행 중이거나 설치된 앱을 고르세요. 관련 프로세스는 자동으로 추가됩니다.',
        },
        {
          title: '규칙이 즉시 적용됩니다',
          desc: '각 앱은 선택한 어댑터에 바로 연결됩니다. 기존 소켓은 앱을 재시작해야 바뀐 규칙을 적용하며, 그때까지 기본 경로로 유출되지 않습니다.',
        },
        {
          title: '트레이로 닫고 보호 유지',
          desc: 'NetPicker를 시스템 트레이에 숨기고 규칙을 계속 실행하세요. 언제든 종료하여 구성은 유지한 채 모든 커널 규칙을 해제할 수 있습니다.',
        },
      ],
    },
    screens: {
      eyebrow: '스크린샷',
      title: '경로를 위한 집중된 어두운 콘솔',
      lead: '필요한 모든 것은 세 화면에 있습니다. 분할 라우팅, 앱 차단, 설정.',
      items: [
        {
          key: 'split',
          title: '앱별 분할 라우팅',
          caption: '선택한 어댑터에 연결된 앱과 모드, 실시간 속도, 어댑터 누적량, 활성 연결.',
        },
        {
          key: 'picker',
          title: '애플리케이션 추가',
          caption: '설치되었거나 실행 중인 앱을 검색하고 여러 개를 선택하거나 .exe, .lnk 파일을 찾아보세요.',
        },
        {
          key: 'block',
          title: '앱 인터넷 차단',
          caption: '앱을 차단 목록으로 옮겨 기존 연결을 끊고 새 연결을 즉시 막습니다.',
        },
      ],
      languageNote:
        '스크린샷은 제공되는 범위에서 영어, 중국어 간체, 일본어 인터페이스를 보여줍니다. 앱 UI는 중국어 간체, 영어, 일본어, 독일어, 프랑스어, 스페인어, 이탈리아어, 한국어의 8개 언어를 지원합니다.',
    },
    compare: {
      eyebrow: '비교',
      title: 'ForceBindIP의 현대적인 대안',
      lead:
        'ForceBindIP는 Windows의 앱별 어댑터 바인딩을 개척했습니다. NetPicker는 커널 강제 적용, 자동 프로세스 그룹화, 앱 차단 기능을 갖춘 듀얼 스택 Windows 10 및 11용으로 만들어졌습니다.',
      cols: ['기능', 'NetPicker', 'ForceBindIP', '프록시 / 앱별 VPN'],
      rows: [
        { label: '규칙이 적용되는 위치', np: 'WFP 커널 드라이버', fb: '사용자 모드 DLL 인젝션', proxy: '애플리케이션 또는 프록시 계층' },
        { label: 'TCP 및 UDP 앱', np: '둘 다 커널에서 재작성', fb: '앱에 따라 다름', proxy: '프록시 지원 앱만' },
        { label: 'IPv4 및 IPv6', np: '둘 다 지원', fb: '중점 사항 아님', proxy: '제품에 따라 다름' },
        { label: '선택한 어댑터가 끊길 때', np: 'Fail-closed — 연결된 앱 차단', fb: 'Fail-closed 보장 없음', proxy: '보통 fail-open' },
        { label: '앱 인터넷 차단', np: '내장, 열린 흐름 중단', fb: '미포함', proxy: '목적이 다름' },
        { label: '관련 프로세스', np: '자동 그룹화, 최대 8개', fb: '각 경로를 수동 추가', proxy: '지원 시 앱별' },
        { label: '라이선스 및 소스', np: 'MIT, 완전한 오픈 소스', fb: '프리웨어, 클로즈드 소스', proxy: '대부분 독점' },
      ],
      note:
        '비교는 2026년 12월 기준 ForceBindIP의 문서화된 동작과 공개 정보를 반영합니다. 프록시와 VPN 동작은 제품마다 다릅니다.',
    },
    safety: {
      title: '테스트 서명 드라이버 — 먼저 트레이드오프를 알아두세요',
      body:
        'NetPicker의 커널 드라이버는 Microsoft가 아닌 로컬 테스트 인증서로 서명됩니다. Windows는 Secure Boot가 꺼져 있고 테스트 모드가 켜져 있을 때만 이를 로드합니다. 이는 PC 보안 태세에 실제 변화를 주므로, 소유하고 신뢰하는 컴퓨터에만 설치하세요.',
      points: [
        'Secure Boot를 끄고 Windows 테스트 모드를 켜야 하며, 데스크톱에 "테스트 모드" 워터마크가 표시됩니다.',
        '공유되거나 회사에서 관리하거나 민감한 컴퓨터, 재부팅이 번거로운 BitLocker 환경에는 적합하지 않습니다.',
        '기술 미리 보기: UWP 앱은 아직 지원되지 않으며 드라이버는 WHQL 서명이 없습니다.',
      ],
      link: '보안 FAQ 읽기',
    },
    cta: {
      title: '모든 경로를 직접 관리하세요.',
      lead: '테스트 빌드를 다운로드하고 몇 분 만에 첫 앱을 연결하고, 더 깊이 알고 싶을 때 가이드를 읽어보세요.',
      note: 'MIT 라이선스의 무료 오픈 소스 · Windows 10 22H2 / 11 x64.',
    },
  },

  download: {
    seo: {
      title: 'NetPicker v0.1.0-test 다운로드 — Windows 앱별 라우터 및 차단기',
      description:
        'Windows 10/11 x64용 NetPicker 테스트 번들 다운로드: WFP 커널 드라이버, 데스크톱 앱, 설치 프로그램 및 제거 프로그램. 173 MiB, MIT 라이선스. SHA-256과 요구 사항을 확인하세요.',
      keywords:
        'NetPicker 다운로드, ForceBindIP 대안 다운로드, Windows 앱별 라우팅 다운로드, 분할 라우팅 소프트웨어, Windows 앱 인터넷 차단, WFP 드라이버 다운로드',
    },
    hero: {
      eyebrow: '다운로드',
      title: 'Windows용 NetPicker 다운로드',
      lead:
        '최신 테스트 빌드에는 필요한 모든 것이 포함되어 있습니다. Python도, 런타임도, 설치 마법사도 필요 없습니다. 폴더를 풀고 설치 스크립트를 실행한 뒤 한 번 재부팅하세요.',
    },
    card: {
      tag: '최신 빌드 · 테스트 서명',
      version: 'v0.1.0-test',
      filename: 'NetPicker-friend-test.zip',
      size: '173 MiB',
      date: '2026년 12월 21일',
      description:
        '완전한 포터블 패키지: NetPicker 데스크톱 앱, WFP 커널 드라이버와 테스트 인증서, 도우미 서비스, 설치 및 제거 스크립트, 사용자 가이드.',
      primary: '.zip 다운로드 · 173 MiB',
      secondary: 'GitHub Releases에서 보기',
      hashLabel: 'SHA-256',
      details: [
        { k: '버전', v: 'v0.1.0-test' },
        { k: '파일 크기', v: '181,726,909바이트 (173 MiB)' },
        { k: '플랫폼', v: 'Windows 10 22H2 / Windows 11 x64' },
        { k: '라이선스', v: 'MIT' },
        { k: '출시일', v: '2026년 12월 21일' },
        { k: '소스 커밋', v: 'e277870' },
      ],
      checksumLink: 'GitHub의 SHA256SUMS.txt',
      sourceLink: 'GitHub에서 소스 둘러보기',
      warning:
        '테스트 서명 드라이버: 설치하려면 Secure Boot를 끄고 Windows 테스트 모드를 켜야 합니다. 다운로드하거나 설치하기 전에 요구 사항과 보안 노트를 읽어보세요.',
    },
    checksum: {
      title: '다운로드 확인',
      text: '다운로드한 zip의 SHA-256 해시를 아래 값 또는 릴리스의 SHA256SUMS.txt와 비교하세요. PowerShell에서 실행:',
      ps: 'Get-FileHash .\\NetPicker-friend-test.zip -Algorithm SHA256',
      sha: '4D15E8FEEF41DD3C26A65887AE14A0500F55DE455714C61574D803519F59DF82',
    },
    before: {
      title: '설치 전에',
      items: [
        'Windows 10 22H2 또는 Windows 11, 64비트, 관리자 계정.',
        'BIOS/UEFI에서 Secure Boot 끄기 — 그렇지 않으면 Windows가 테스트 서명 드라이버를 로드하지 않습니다.',
        'BitLocker 또는 장치 암호화: 복구 키를 백업하거나 먼저 보호를 일시 중지하세요. 부팅 설정을 변경하면 키를 요구할 수 있습니다.',
        '직접 소유하고 신뢰하는 컴퓨터 — 공유되거나 회사에서 관리하거나 민감한 기기는 피하세요.',
        '백신이 테스트 드라이버나 단일 파일 앱을 경고할 수 있습니다. 백신을 끄기보다 압축을 푼 폴더를 신뢰하세요.',
      ],
    },
    install: {
      eyebrow: '설치',
      title: '다섯 단계로 설치',
      steps: [
        {
          title: '전체 폴더 압축 풀기',
          desc: 'NetPicker-friend-test.zip을 {{D:\\NetPicker}} 같은 고정된 위치에 압축 해제하세요. 모든 파일을 함께 유지하고 {{NetPicker.exe}}만 복사하지 마세요.',
        },
        {
          title: 'Secure Boot 끄기',
          desc: '재시작 후 BIOS/UEFI에 들어가세요(보통 F2, Del, F10 또는 Esc). Security 또는 Boot에서 Secure Boot를 Disabled로 설정하고 저장한 뒤 Windows로 부팅하세요.',
        },
        {
          title: '{{1-安装测试版.cmd}} 실행',
          desc: '첫 번째 스크립트를 더블 클릭하고 UAC 확인을 승인하세요. 테스트 인증서를 신뢰하고 Windows 테스트 모드를 활성화한 뒤 재시작을 제안합니다.',
        },
        {
          title: '재시작 후 다시 실행',
          desc: '재시작 후 {{1-安装测试版.cmd}}를 다시 더블 클릭하세요. 드라이버와 도우미 서비스를 등록 및 시작하고 NetPicker를 엽니다.',
        },
        {
          title: '첫 앱 추가',
          desc: '대상 어댑터를 선택하고 앱을 추가한 뒤 트래픽이 선택한 어댑터를 통과하는지 확인하세요. 데스크톱의 "테스트 모드" 워터마크는 정상입니다.',
        },
      ],
      note: '테스트 모드를 한 번 활성화하면 데스크톱에 "테스트 모드" 워터마크가 계속 표시됩니다. 드라이버가 설치된 동안에는 Secure Boot를 다시 켜지 마세요.',
    },
    uninstall: {
      title: '제거 및 Windows 복원',
      text: 'NetPicker 폴더의 {{2-卸载恢复.cmd}}를 더블 클릭하세요. NetPicker를 종료하고 드라이버와 필터 서비스를 제거하며 테스트 인증서를 삭제하고 테스트 모드를 끕니다. Windows를 재시작한 뒤 원하면 BIOS에서 Secure Boot를 다시 활성화하세요. {{C:\\ProgramData\\NetPicker}}의 저장된 규칙 파일은 유지됩니다.',
    },
    req: {
      eyebrow: '요구 사항',
      title: '시스템 요구 사항',
      rows: [
        { k: '운영 체제', v: 'Windows 10 22H2 또는 Windows 11, 64비트 (둘 다 검증됨, 다른 버전과 ARM64는 미검증)' },
        { k: '프로세서', v: 'x64 프로세서' },
        { k: '권한', v: 'UAC가 있는 관리자 계정' },
        { k: '부팅 및 서명', v: 'Secure Boot 비활성화, Windows 테스트 모드(testsigning) 활성화' },
        { k: '디스크', v: '압축을 푼 폴더용 약 180 MB, 고정 경로에 배치' },
        { k: 'Python', v: '최종 사용자에게 필요 없음 — 앱과 도우미가 포함됨' },
      ],
      note: '소스에서 빌드하는 편이 낫나요? 개발자 요구 사항은 가이드에 있습니다.',
    },
    cta: {
      title: '설치하셨나요? 앱 라우팅과 차단을 배워보세요.',
      lead: '가이드에서 라우팅 모드, 관련 프로세스 그룹, 모니터링, 데이터 파일, 제거 방법을 다룹니다.',
    },
  },

  guide: {
    seo: {
      title: 'NetPicker 가이드 — Windows 앱별 라우팅 및 앱 차단',
      description:
        'Windows에서 NetPicker 사용하기: WFP로 앱을 네트워크 어댑터에 연결, 앱 인터넷 차단, 엄격 및 호환 모드 이해, 데이터 파일과 알려진 제한.',
      keywords:
        'NetPicker 가이드, Windows 앱별 라우팅 튜토리얼, 애플리케이션을 네트워크 어댑터에 연결, Windows 앱 인터넷 차단, ForceBindIP 대안 가이드, WFP 분할 라우팅',
    },
    hero: {
      eyebrow: '가이드',
      title: '앱별 라우팅과 차단, 단계별 안내',
      lead:
        '첫 실행부터 고급 동작까지: NetPicker가 트래픽을 라우팅하는 방식, 규칙이 작동하는 방식, 데이터 저장 위치, 테스트 빌드에서 기대할 수 있는 것.',
    },
    sections: [
      {
        id: 'how-it-works',
        title: 'NetPicker 작동 방식',
        paragraphs: [
          'NetPicker는 Qt Quick 데스크톱 인터페이스와 소형 도우미 서비스가 함께 있는 Windows Filtering Platform(WFP) 커널 드라이버, 두 부분으로 구성됩니다. 앱을 대상 어댑터나 차단 목록에 추가하면 규칙이 병합되어 드라이버로 전달되고 즉시 적용됩니다.',
          '분할 라우팅은 {{ALE_BIND_REDIRECT}}와 {{ALE_CONNECT_REDIRECT}}의 WFP 리디렉션 콜아웃, 그리고 {{ALE_AUTH_CONNECT}} 가드를 사용합니다. UDP와 TCP 흐름은 대상 어댑터의 주소에 바인딩되고 차단된 앱은 연결이 생성되기 전에 중지됩니다. 프록시 서버, 루프백 터널, 패킷 캡처 드라이버는 관여하지 않습니다.',
        ],
        bullets: [
          '대상 어댑터에 연결할 수 없거나 비활성화되었거나 필요한 IPv4/IPv6 주소가 없나요? 연결된 앱은 기본 경로로 보내지지 않고 차단됩니다.',
          '워치독이 약 0.18초마다 어댑터 가용성을 확인하고 변경된 IP 주소를 따라갑니다. 이전 주소의 오래된 소켓은 앱이 다시 연결할 때까지 차단된 상태로 유지됩니다.',
        ],
      },
      {
        id: 'split-routing',
        title: '분할 라우팅: 앱을 어댑터에 연결',
        paragraphs: [
          '한 앱이 특정 업링크를 사용해야 하고 나머지 시스템은 기본 경로를 유지해야 할 때 분할 라우팅을 사용하세요. 예를 들어 브라우저는 Wi-Fi에 두고 게임만 USB 테더링으로 보내는 경우입니다.',
        ],
        steps: [
          {
            title: '대상 어댑터 선택',
            desc: '앱별 라우팅 페이지 상단에서 어댑터를 선택하세요(Wi-Fi, Ethernet, USB 테더링 등이 나열됩니다). 카드에는 주소, 실시간 속도, 60초 곡선, 누적 트래픽이 표시됩니다.',
          },
          {
            title: '애플리케이션 추가',
            desc: '{{.exe}} 또는 {{.lnk}}를 연결된 앱 카드로 끌어다 놓거나 추가 버튼을 사용하세요. 선택기는 설치 및 실행 중인 앱을 검색과 모든 앱 / 실행 중 / 설치됨 필터로 보여주며, 찾아보기는 Windows 기본 파일 대화 상자를 엽니다. 바로 가기는 실제 실행 파일로 확인됩니다.',
          },
          {
            title: '관련 프로세스 검토',
            desc: 'NetPicker는 제품 설치 디렉터리(필요 시 위로 한두 단계까지)를 검사하여 업데이터, 도우미 등 관련 실행 파일을 최대 8개까지 추가합니다. 행은 "관련 N개" 알약 아래 접힙니다. 클릭하여 펼치거나 관련 행 하나만 다룰 수 있습니다.',
          },
          {
            title: '엄격 또는 호환 모드 선택',
            desc: '엄격(기본값)은 와일드카드 및 명시적 유니캐스트 바인딩을 다시 쓰며, 게임과 메신저 같은 UDP 앱에 필요합니다. 호환은 와일드카드 바인딩만 다시 씁니다. 명시적인 비대상 바인딩은 되돌아가지 않고 fail-closed로 처리됩니다.',
          },
          {
            title: '규칙 변경 후 앱 재시작',
            desc: '새 규칙은 즉시 적용되지만 변경 전에 생성된 소켓은 앱을 완전히 재시작해야 합니다. 그때까지 엄격 모드는 이전 소스 주소를 기본 어댑터로 유출시키지 않고 차단합니다.',
          },
        ],
        note: '연결된 앱 목록은 현재 선택한 어댑터에 연결된 앱만 보여줍니다. 다른 어댑터에 연결된 앱은 카드 부제의 숫자와 함께 숨겨지며, 어댑터를 전환해도 기존 연결이 이동하지 않습니다.',
      },
      {
        id: 'app-blocking',
        title: '앱의 인터넷 차단',
        paragraphs: [
          '앱 차단 페이지는 애플리케이션을 네트워크에서 완전히 차단합니다. 집중을 방해하는 게임, 런처, 텔레메트리가 많은 도구를 막거나 앱이 오프라인에서 어떻게 동작하는지 시험할 때 유용합니다.',
        ],
        bullets: [
          '앱을 로컬 목록에서 차단 목록으로 옮기거나, 직접 찾아보거나 끌어다 놓아 {{.exe}} 또는 {{.lnk}}를 추가하세요.',
          '차단된 각 앱은 대상이 없는 엄격 규칙이 됩니다. 기존 TCP/UDP 흐름은 {{FwpsFlowAbort0}}로 중단되고 새 연결은 {{ALE_AUTH_CONNECT}}에서 거부됩니다.',
          '관련 프로세스는 자동으로 그룹화되어 "관련 N개" 알약으로 표시됩니다. 기본 앱을 되돌리면 그룹 전체가 복원되며, 관련 행 하나만 따로 복원할 수도 있습니다.',
          '{{winget.exe}} 또는 {{WindowsPackageManagerServer.exe}} 같은 공유 구성 요소는 이를 사용하는 다른 앱에도 영향을 줄 수 있습니다. 그룹을 펼치고 필요하면 해당 행만 복원하세요.',
          '같은 앱이 라우팅과 차단에 모두 있으면 차단이 우선합니다. 차단을 해제하면 기존 라우팅 규칙이 다시 활성화됩니다.',
          '목록은 {{blocked_apps.json}}에 저장되며 다음에 NetPicker가 실행될 때 복원됩니다.',
        ],
      },
      {
        id: 'monitoring',
        title: '트래픽 모니터링과 누적 합계',
        paragraphs: [
          '어댑터 카드는 실시간 업로드 및 다운로드 속도, 60초 그래프, 추적 시작 이후의 누적 바이트를 보여줍니다. 합계는 {{traffic_stats.json}}에 저장되어 재시작 후에도 유지되며 카드에서 규칙이나 실시간 속도에 영향을 주지 않고 초기화할 수 있습니다.',
        ],
        bullets: [
          '앱별 속도는 관리자 권한의 TCP ESTATS를 사용하며 IPv4 TCP 연결만 다룹니다. 순수 UDP, IPv6 전용, 유휴 연결은 라우팅이 작동해도 0 B/s로 표시될 수 있습니다.',
          '어댑터 속도와 누적 합계는 시스템 인터페이스 카운터에서 가져옵니다.',
          '활성 연결 카드는 연결된 앱의 활성 소켓과 로컬 주소, 원격 주소, 상태를 나열합니다.',
        ],
      },
      {
        id: 'tray-and-autostart',
        title: '트레이, 자동 시작, 언어',
        paragraphs: [
          '기본적으로 NetPicker 창을 닫으면 시스템 트레이로 최소화되어 규칙이 계속 실행됩니다. 트레이 아이콘을 왼쪽 클릭하거나 더블 클릭하면 창이 다시 열리고, 오른쪽 클릭하면 창 표시 또는 종료 및 규칙 해제를 선택할 수 있습니다. 최소화 옵션이 꺼져 있으면 닫을 때 확인을 요청하고 종료합니다.',
        ],
        bullets: [
          '종료하면 활성 커널 규칙이 지워지지만 {{rules.json}}, {{blocked_apps.json}}, {{settings.json}}은 유지되어 다음 실행 시 복원됩니다.',
          'Windows 시작 시 실행을 켜면 관리자 권한 로그온 작업 {{NetPickerAutostart}}이 생성되어 NetPicker가 트레이로 최소화된 상태로 시작됩니다.',
          '인터페이스 언어는 설정에서 중국어 간체, 영어, 일본어, 독일어, 프랑스어, 스페인어, 이탈리아어, 한국어 사이를 즉시 전환할 수 있으며 {{settings.json}}에 저장됩니다.',
        ],
      },
      {
        id: 'data-files',
        title: '데이터 파일과 백업',
        paragraphs: [
          'NetPicker는 구성을 {{C:\\ProgramData\\NetPicker}}에 저장합니다. 규칙을 백업하거나 이전하려면 JSON 파일을 복사하세요. 드라이버는 자체적으로 {{HKLM\\SOFTWARE\\NetPicker\\RuleSetV1}}에 영구 규칙 블록을 유지합니다.',
        ],
        table: {
          headers: ['경로', '용도'],
          rows: [
            ['{{C:\\ProgramData\\NetPicker\\rules.json}}', '분할 라우팅 규칙, 대상 어댑터 주소, 모드, 관련 그룹'],
            ['{{C:\\ProgramData\\NetPicker\\blocked_apps.json}}', '차단된 앱과 관련 프로세스 그룹'],
            ['{{C:\\ProgramData\\NetPicker\\settings.json}}', '트레이, 자동 시작, 인터페이스 언어 설정'],
            ['{{C:\\ProgramData\\NetPicker\\traffic_stats.json}}', '어댑터별 누적 업로드 및 다운로드 바이트'],
            ['{{C:\\ProgramData\\NetPicker\\icons\\}}', '추출한 애플리케이션 아이콘 캐시'],
          ],
        },
      },
      {
        id: 'limitations',
        title: '알려진 제한과 호환성',
        paragraphs: ['NetPicker는 기술 미리 보기입니다. 중요한 작업에 의존하기 전에 이 제한을 읽어보세요.'],
        bullets: [
          '테스트 서명 드라이버: Secure Boot를 끄고 Windows 테스트 모드를 켜야 합니다. 민감하거나 공유되거나 회사에서 관리하는 컴퓨터에는 적합하지 않습니다.',
          '공유 규칙 예산: 분할 라우팅과 차단된 앱은 최대 512개의 커널 규칙을 공유하며 관련 프로세스도 한도를 차지합니다. 공간이 부족하면 기본 앱은 유지되고 경고가 표시됩니다.',
          'UWP/AppContainer 패키지 ID 일치는 아직 구현되지 않았습니다. UWP 앱은 라우팅이나 차단이 되지 않을 수 있습니다.',
          '앱별 속도는 IPv4 TCP ESTATS로 제한됩니다. UDP 및 IPv6 앱별 속도는 0 B/s로 표시될 수 있습니다.',
          'Windows 10 22H2와 Windows 11 x64에서만 검증되었습니다. 다른 Windows 버전과 ARM64는 미검증입니다.',
          '안티치트나 보호된 프로세스는 테스트 서명 드라이버와 함께 실행을 거부할 수 있습니다(예: Secure Boot를 요구하는 게임).',
          '바인딩은 새 연결에 적용됩니다. 규칙 전에 생성된 기존 UDP 흐름은 앱을 재시작해야 다시 쓰입니다.',
        ],
      },
      {
        id: 'from-source',
        title: '소스에서 실행 및 빌드',
        paragraphs: [
          '개발자는 Python 3.12 x64, PySide6 6.12, psutil, pywin32로 소스에서 NetPicker를 실행할 수 있습니다. 드라이버와 도우미는 Windows SDK/WDK와 Visual Studio Build Tools로 빌드하며 전체 단계는 저장소 문서에 있습니다.',
        ],
        bullets: [
          '저장소 복제: {{git clone https://github.com/1378059546/NetPicker-Windows-Per-App-Router.git}}',
          '{{pip install -r requirements.txt}}로 종속성을 설치하고 {{python netpicker_main.py}}로 앱을 시작하세요.',
          '{{python netpicker_main.py --demo}}로 WFP 드라이버를 건드리지 않고 인터페이스를 둘러보세요.',
          '패키징과 드라이버 빌드 세부 사항은 README, {{docs/wfp-poc0-build.md}}, {{packaging/NetPicker.spec}}에 있습니다.',
        ],
      },
    ],
    cta: {
      title: 'NetPicker를 사용해 볼 준비가 되셨나요?',
      lead: '테스트 번들을 다운로드하거나 GitHub에서 소스 코드를 둘러보세요.',
    },
  },

  faq: {
    seo: {
      title: 'NetPicker FAQ — 테스트 서명 드라이버, 보안, 설치 및 제한',
      description:
        'NetPicker에 대한 답변: Secure Boot 끄기와 테스트 모드가 필요한 이유, 안전성, 제거, 지원 Windows 버전과 앱, 규칙 제한, 데이터 파일, 문제 해결.',
      keywords:
        'NetPicker FAQ, NetPicker Secure Boot, 테스트 서명 드라이버, Windows 앱별 라우팅 도움말, ForceBindIP 대안 FAQ, NetPicker 제거',
    },
    hero: {
      eyebrow: 'FAQ',
      title: '자주 묻는 질문',
      lead: '테스트 서명 드라이버, 설치, 라우팅 동작, 제한, 문제 해결에 대한 솔직한 답변.',
    },
    items: [
      {
        q: 'NetPicker는 정확히 무엇을 하나요?',
        a: 'NetPicker는 WFP 커널 드라이버로 선택한 Windows 애플리케이션을 특정 네트워크 어댑터에 연결하거나 인터넷 접근을 완전히 차단합니다. 다른 애플리케이션은 Windows의 일반 라우팅을 계속 사용합니다.',
      },
      {
        q: 'NetPicker는 무료이며 오픈 소스인가요?',
        a: '네. NetPicker는 MIT 라이선스로 배포됩니다. 소스 코드, 설계 노트, 릴리스는 GitHub의 1378059546/NetPicker-Windows-Per-App-Router에서 확인할 수 있습니다.',
      },
      {
        q: '왜 Secure Boot를 끄고 Windows 테스트 모드를 켜야 하나요?',
        a: '커널 드라이버는 Microsoft가 신뢰하는 서명이 아닌 로컬 테스트 인증서로 서명됩니다. Windows는 Secure Boot가 비활성화되고 테스트 모드(testsigning)가 활성화된 경우에만 테스트 서명 드라이버를 로드합니다. 정식 릴리스에는 EV 코드 서명 인증서와 Microsoft의 증명/WHQL 서명이 필요하며, 데스크톱의 "테스트 모드" 워터마크는 정상적인 부작용입니다.',
      },
      {
        q: '주 PC에 설치해도 안전한가요?',
        a: '트레이드오프를 이해하는 경우에만 안전합니다. Secure Boot를 끄고 테스트 모드를 켜면 부팅 시 보안 기준이 낮아지고, 개념 증명 드라이버의 IOCTL 권한은 여전히 비교적 광범위합니다. 직접 소유하고 신뢰하는 컴퓨터에만 설치하고, 공유되거나 회사에서 관리하거나 민감한 시스템에는 설치하지 마세요. BitLocker가 활성화되어 있으면 복구 키를 백업하거나 부팅 설정을 변경하기 전에 보호를 일시 중지하세요.',
      },
      {
        q: 'NetPicker를 제거하고 시스템을 복원하려면 어떻게 하나요?',
        a: 'NetPicker 폴더에서 {{2-卸载恢复.cmd}}를 실행하고 안내에 따라 재시작하세요. 스크립트는 앱을 중지하고 드라이버와 도우미 서비스를 제거하며 테스트 인증서를 삭제하고 테스트 모드를 끕니다. 그런 다음 BIOS에서 Secure Boot를 다시 활성화할 수 있습니다. {{C:\\ProgramData\\NetPicker}}의 규칙 파일은 유지되며, 완전히 제거하려면 해당 폴더를 수동으로 삭제하세요.',
      },
      {
        q: '어떤 Windows 버전과 앱이 지원되나요?',
        a: 'Windows 10 22H2 및 Windows 11, 64비트, 관리자 권한 — 지금까지 검증된 구성입니다. 다른 Windows 버전과 ARM64는 미검증입니다. .exe로 시작하는 클래식 Win32 앱(게임, 브라우저, 메신저, 런처, 업데이터)을 추가할 수 있으며 .lnk 바로 가기는 대상 실행 파일로 확인됩니다. UWP/AppContainer 앱, 보호된 프로세스, 테스트 서명 드라이버를 거부하는 안티치트는 작동하지 않을 수 있습니다.',
      },
      {
        q: '어댑터나 모드를 변경한 후에도 앱이 이전 경로를 사용하는 이유는 무엇인가요?',
        a: 'Windows는 소켓이 연결될 때 나가는 인터페이스를 선택합니다. 이후 변경된 규칙은 새 연결에 적용되므로 앱을 완전히 종료하고 다시 시작하세요. 재시작 전까지 커널 가드는 이전 소스 주소의 소켓이 기본 어댑터로 넘어가지 않도록 차단합니다.',
      },
      {
        q: '대상 어댑터의 연결이 끊기거나 IP 주소가 바뀌면 어떻게 되나요?',
        a: '연결된 앱은 fail-closed로 차단되며 기본 어댑터로 절대 넘어가지 않습니다. 약 0.18초마다 실행되는 워치독이 어댑터 상태를 추적하고 새 기본 IP를 따라가며, 어댑터에 다시 연결되면 트래픽을 복원합니다. 기존 연결을 새 IP로 옮기려면 앱을 재시작하세요.',
      },
      {
        q: '관련 프로세스 그룹화는 어떤 역할을 하나요?',
        a: '앱을 추가할 때 NetPicker는 설치 디렉터리(필요 시 상위 두 단계까지)를 검사하여 업데이터나 패키지 관리자 구성 요소 같은 도우미 실행 파일을 최대 8개까지 찾습니다. 이들은 그룹으로 묶여 런처와 도우미가 하나의 경로나 차단을 공유합니다. 그룹을 펼쳐 관련 프로세스 하나만 제거하거나 복원할 수 있습니다. winget.exe 같은 공유 구성 요소는 이를 사용하는 다른 앱에도 영향을 줄 수 있습니다.',
      },
      {
        q: '앱이 분명히 온라인인데 0 B/s로 표시되는 이유는 무엇인가요?',
        a: '앱별 속도 측정은 Windows TCP ESTATS에 의존하며 IPv4 TCP 연결만 다룹니다. 순수 UDP, IPv6 전용, 유휴 또는 아직 연결되지 않은 앱은 라우팅이 활성화되어 있어도 0 B/s로 표시될 수 있습니다. 어댑터 수준 그래프와 합계는 항상 전체 인터페이스 트래픽을 반영합니다.',
      },
      {
        q: '규칙은 몇 개까지 만들 수 있고 데이터는 어디에 저장되나요?',
        a: '분할 라우팅과 차단된 앱은 최대 512개의 커널 규칙 한도를 공유하며, 관련 프로세스 하나마다 슬롯을 하나씩 사용합니다. 규칙, 차단된 앱, 설정, 트래픽 합계는 {{C:\\ProgramData\\NetPicker}}의 JSON 파일에 저장됩니다. NetPicker에는 클라우드 계정이 없으며 텔레메트리를 보내지 않습니다.',
      },
      {
        q: 'Python이나 런타임이 필요한가요?',
        a: '아니요. 다운로드 가능한 번들에는 자체 포함된 NetPicker.exe와 드라이버, 도우미 서비스, 설치 스크립트가 들어 있습니다. Python과 PySide6는 소스에서 실행하거나 빌드할 때만 필요합니다.',
      },
      {
        q: '백신이나 SmartScreen이 경고했습니다. 정상인가요?',
        a: '테스트 서명 커널 드라이버와 단일 파일로 패키징된 앱은 평판 경고를 자주 발생시킵니다. 공개된 SHA-256으로 zip을 확인하고 공식 GitHub 저장소에서만 다운로드하세요. 백신의 신뢰 목록에 압축을 푼 폴더를 추가하고, 시스템 전체의 실시간 보호를 끄지 마세요.',
      },
      {
        q: 'NetPicker를 설치하면 다른 앱이나 VPN이 망가지나요?',
        a: '연결되지 않은 앱은 라우팅 규칙의 영향을 받지 않습니다. 앱을 차단하면 관련 그룹의 프로세스에도 영향을 줄 수 있고, 라우팅을 변경하는 VPN이나 프록시는 어댑터 선택과 상호 작용할 수 있습니다. 트레이에서 언제든 NetPicker를 종료하여 모든 규칙을 해제하세요.',
      },
    ],
    more: {
      title: '아직 해결되지 않았거나 버그를 발견하셨나요?',
      text: '기존 보고서를 검색하거나 Windows 버전, NetPicker 버전, {{%TEMP%\\netpicker-qml.log}}의 세부 정보와 함께 새 이슈를 등록하세요.',
      link: 'GitHub에서 이슈 열기',
    },
  },
};
