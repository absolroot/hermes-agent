import type { RedesignOverlay } from './types'

// Korean wording for the redesigned shell.
export const koRedesign: RedesignOverlay = {
  inbox: {
    emptyDesc: '이 에이전트의 루틴이 보낸 결과가 표시됩니다. 루틴에서 결과 전송 설정과 최근 실행을 확인하세요.',
    newResultsTitle: count => `새 루틴 결과 ${count}건`
  },
  gatewayAutostart: {
    changeLater: '설정 → 시스템 → 시작에서 언제든지 변경할 수 있습니다.'
  },
  sharedMetrics: {
    collectedReliability:
      '앱 상태: 충돌, 시작 및 응답 속도, 업데이트, 메시징 연결, 연결되는 기기 유형별 수, 로그인 및 시작 방식, 그리고 연결이 정상적으로 작동하는지 여부',
    collectedMilestones: '설치 진행: 완료된 단계, 제공업체 연결, 스킬/플러그인/루틴 수',
    sending:
      '공유 시 Hermes는 에이전트별 랜덤 ID와 함께 하루에 한 번 Nous에 통계를 전송합니다. 설치 사실을 알리는 단발성 알림을 제외하고, 동의 전 통계는 절대 전송되지 않습니다. 언제든지 설정에서 변경할 수 있습니다.',
    sendDesc:
      '개수만 기록되며, 에이전트별 랜덤 ID와 함께 하루에 한 번 전송됩니다. 메시지, 파일, 경로 또는 오류 텍스트는 절대 포함되지 않습니다.',
    consentBody:
      'Hermes는 사용 패턴을 계산할 수 있습니다: 채팅 길이, 실행된 모델 및 도구, 실패 시점. 하지만 메시지, 파일, 경로 또는 오류 텍스트는 절대 기록되지 않습니다.',
    collectedActivity: '채팅: 길이, 결과, 오류 유형, 일일 활성 시간'
  },
  appTour: {
    capabilities: {
      text: '에이전트가 사용할 수 있는 스킬, 도구 및 플러그인입니다. 여기에 더 추가하세요.'
    },
    messaging: {
      text: 'Telegram, Slack, Discord 등 다양한 플랫폼에서 에이전트에 접근하세요.'
    },
    newSession: {
      text: '새 채팅은 독립적인 컨텍스트를 가집니다. 작업마다 하나씩 사용하세요.'
    }
  },
  firstRun: {
    intro: {
      greeting: '안녕하세요. 에이전트입니다.'
    },
    guide: {
      upgradeRequired:
        '채팅 없이 설정하려면 이 컴퓨터의 Hermes를 업데이트해야 합니다. hermes update를 실행하고 Hermes를 다시 시작한 뒤 다시 시도하세요. 기존 채팅은 그대로 유지됩니다.'
    }
  },
  connectors: {
    disclaimer: '연결은 선택 사항입니다. 에이전트가 사용할 앱을 원하는 만큼만 승인하세요.',
    namedAccount: (app: string, alias: string) => `에이전트가 이 ${app} 계정을 ${alias}로 지정했습니다.`,
    unavailable: '이 채팅에 대해 연결기는 사용 불가능합니다.'
  },
  catalog: {
    toolsets: {
      mostUsedBlurb: '에이전트가 가장 많이 사용하는 도구 세트를 보여줍니다.',
      essentialsBlurb: '일상적인 에이전트 작업에 필요한 도구입니다.',
      themes: {
        recall: {
          blurb: '에이전트가 기억하는 내용과 검색할 수 있는 스킬 및 이력입니다.'
        },
        more: {
          blurb: '에이전트가 켤 수 있는 모든 기타 기능입니다.'
        }
      }
    },
    installDescription: '이 스킬은 새 채팅에서 사용 가능합니다. 신뢰할 수 있는 출처만 설치하세요.',
    installHint: '설치 전에 출처를 확인하세요. 변경 사항은 새 채팅에 적용됩니다.'
  },
  connectorsPage: {
    page: {
      noMatchBody: '일치하는 항목이 없습니다. 에이전트에게 더 많은 도구를 제공하려면 자체 MCP 서버를 추가하세요.'
    },
    dialog: {
      disconnectBody:
        '같은 Nous 계정을 사용하는 모든 에이전트에서 이 계정의 연결을 해제합니다. 언제든지 다시 연결할 수 있습니다.',
      appSwitch: (name: string) => `에이전트가 ${name}를 사용할 수 있습니다.`,
      nousLine: 'Nous 앱은 에이전트가 아닌 계정을 따릅니다.',
      rulesSignIn: '에이전트가 여기서 할 수 있는 작업을 변경하려면 로그인하세요.'
    },
    accounts: {
      removeBody:
        '이 작업은 동일한 Nous 계정을 사용하는 모든 에이전트의 연결된 계정을 제거합니다. 다른 계정은 연결된 상태로 유지됩니다.'
    },
    tools: {
      summaryTitle: (name: string) => `에이전트가 ${name}로 할 수 있는 작업`,
      summaryPreviewTitle: (name: string) => `연결 후 에이전트가 ${name}로 할 수 있는 작업`,
      goneBody: '에이전트가 더 이상 호출할 수 없습니다. 행은 제거할 때까지 유지되므로 항목이 사라지지 않습니다.'
    }
  },
  common: {
    bots: '에이전트'
  },
  boot: {
    steps: {
      connectingGateway: '기기에 연결 중',
      loadingSessions: '최근 채팅 로드 중'
    },
    failure: {
      remoteTitle: '원격 기기 로그인 필요',
      remoteDescription:
        '원격 기기 세션이 만료되었습니다. 다시 로그인하여 연결하세요. 여기서는 채팅이나 설정이 삭제되지 않습니다.',
      useLocalGateway: '로컬 기기 사용',
      gatewaySettings: '기기 설정',
      remoteSignInHint: signInLabel =>
        `저장된 원격 브라우저 세션에서 로그아웃한 후 ${signInLabel}을 엽니다.이 기기를 사용하여 번들 백엔드로 전환하세요.`,
      remoteFailureHint: '기기 URL을 확인하거나 기기 설정에서 로그인하거나 로컬 기기로 전환하세요.',
      cloudDownDescription:
        '연결 중인 Nous 관리 클라우드 에이전트가 서버 오류를 반환합니다. 여기서는 재시작이 불가능하므로 상태를 확인하거나 로컬 기기로 전환하거나 지원을 요청하세요.',
      signedInMessage: '원격 기기 연결 중…',
      signInToRemoteGateway: '원격 기기 로그인'
    }
  },
  notifications: {
    sharedProfileWarning:
      '다른 Hermes 설치에서 이 에이전트를 사용 중입니다. 두 설치 모두 설정과 데이터를 공유하므로 변경 사항이 충돌할 수 있습니다. 계속 진행하거나 변경 사항 적용 전에 다른 설치를 닫으세요.',
    errors: {
      gatewayAuthFailed:
        '이 Hermes는 저장된 로그인 정보를 더 이상 받지 않습니다. Machines를 열어 다시 로그인하거나 새 액세스 토큰을 붙여넣은 후 다시 시도하세요.'
    },
    actions: {
      openGateways: 'Machines 열기'
    },
    voice: {
      liveDelegationFailed: '요청을 에이전트에 전달하지 못했습니다.',
      couldNotStartSession: '음성 채팅을 시작하지 못했습니다.',
      liveEnded: '라이브 음성 채팅 종료',
      liveEndedConnectionLost: '라이브 음성 채팅 연결이 끊겼습니다.',
      liveEndedClosed: '라이브 음성 채팅을 서비스에서 종료했습니다.'
    },
    native: {
      inputBody: '에이전트가 응답을 기다리고 있습니다.',
      turnDoneTitle: '에이전트 완료'
    }
  },
  promptNotices: {
    sessionCommands: {
      busy: command =>
        `채팅이 바쁨 — 에이전트가 여전히 응답 중입니다. 현재 응답을 먼저 중지한 후 (Stop 버튼 또는 터미널에서 Ctrl+C) /${command}를 실행하세요.`,
      busyCompressing: command => `채팅이 바쁨 — /compress 실행 중입니다. 완료되면 /${command}를 실행하세요.`,
      titleSet: (title, queued) => `채팅 제목 설정됨: ${title}${queued ? ' (queued while the chat starts)' : ''}`,
      titleCleared: '채팅 제목 지워짐.'
    },
    desktopCommands: {
      configFooter:
        '설정에서 설정을 변경하거나, Hermes가 실행 중인 기기에서 `hermes config edit`으로 config.yaml을 편집하세요.',
      historyHermes: '에이전트',
      saveLegacyRefused:
        '저장되지 않음:이 기기의 Hermes는 익명화되거나 이름이 붙거나 JSON이 아닌 복사본을 내보낼 수 없습니다. Hermes를 업데이트하거나 옵션 없이 /save를 실행하여 해당 기기에 원본 JSON을 작성하세요.',
      savedOnHost: path => `Hermes가 실행 중인 기기에 저장됨: ${path}`,
      exportRemote:
        '/export는 Hermes가 실행 중인 기기에서 에이전트를 패키징합니다.이 컴퓨터가 아닙니다. 해당 기기에서 `hermes profile export`를 실행하세요.',
      importRemote:
        '/import는 Hermes가 실행 중인 기기에 에이전트를 설치합니다.이 컴퓨터가 아닙니다. 해당 기기에서 `hermes profile import <archive>`를 실행하세요.',
      checkpointsDisabled: '이 채팅에 체크포인트가 활성화되지 않았습니다. (config.yaml에서 checkpoints.enabled 설정).',
      backupUsage: '사용법: /backup export [에이전트] | /backup import — /backup snapshot은 터미널에서 실행됩니다.'
    }
  },
  sendDiagnostics: {
    privacyNotice:
      '진단 자료를 Nous 내부 저장소에 업로드합니다. 공개 게시물로 올라가지 않습니다. 시스템 정보(운영체제, 버전, 제공업체, 설정된 API 키의 종류)와 에이전트, Hermes 서비스, Desktop 로그 전문이 각 512KB까지 포함됩니다. API 키 값은 포함하지 않습니다. 로그에는 대화 내용, 도구 출력, 파일 경로가 있을 수 있습니다. 업로드하기 전에 비밀 정보를 가립니다. Nous 직원과 허용 목록에 등록된 Discord 운영진만 볼 수 있으며 14일 뒤 자동 삭제됩니다.'
  },
  keybinds: {
    categories: {
      profiles: '에이전트',
      session: '채팅'
    },
    actions: {
      'nav.profiles': '에이전트 열기',
      'nav.cron': '루틴 열기',
      'view.toggleProfileRail': '에이전트 레일 토글',
      'profile.default': '기본 에이전트로 전환',
      'profile.switch.1': '에이전트 1으로 전환',
      'profile.switch.2': '에이전트 2로 전환',
      'profile.switch.3': '에이전트 3로 전환',
      'profile.switch.4': '에이전트 4로 전환',
      'profile.switch.5': '에이전트 5로 전환',
      'profile.switch.6': '에이전트 6로 전환',
      'profile.switch.7': '에이전트 7로 전환',
      'profile.switch.8': '에이전트 8로 전환',
      'profile.switch.9': '에이전트 9로 전환',
      'profile.switch.10': '에이전트 10로 전환',
      'profile.switch.11': '에이전트 11로 전환',
      'profile.switch.12': '에이전트 12로 전환',
      'profile.switch.13': '에이전트 13로 전환',
      'profile.switch.14': '에이전트 14로 전환',
      'profile.switch.15': '에이전트 15로 전환',
      'profile.switch.16': '에이전트 16로 전환',
      'profile.switch.17': '에이전트 17로 전환',
      'profile.switch.18': '에이전트 18로 전환',
      'profile.next': '다음 에이전트',
      'profile.prev': '이전 에이전트',
      'profile.toggleAll': '모든 에이전트 보기 전환',
      'profile.create': '에이전트 만들기',
      'agents.new': '새 에이전트(에이전트 페이지)',
      'nav.artifacts': '라이브러리 열기',
      'session.new': '새 채팅',
      'session.newTab': '새 채팅 탭',
      'session.next': '다음 채팅',
      'session.prev': '이전 채팅',
      'session.slot.1': '최근 채팅 1로 전환',
      'session.slot.2': '최근 채팅 2로 전환',
      'session.slot.3': '최근 채팅 3로 전환',
      'session.slot.4': '최근 채팅 4로 전환',
      'session.slot.5': '최근 채팅 5로 전환',
      'session.slot.6': '최근 채팅 6로 전환',
      'session.slot.7': '최근 채팅 7로 전환',
      'session.slot.8': '최근 채팅 8로 전환',
      'session.slot.9': '최근 채팅 9로 전환',
      'session.focusSearch': '채팅 검색',
      'session.togglePin': '현재 채팅 고정 전환',
      'session.archive': '현재 채팅 보관',
      'view.toggleSidebar': '채팅 사이드바 전환',
      'view.cycleSidebarGrouping': '채팅 그룹화 방식 전환'
    }
  },
  settings: {
    subpages: {
      gatewayConnection: '기본 기기'
    },
    nav: {
      gateway: '기기',
      sessions: '채팅'
    },
    plugins: {
      installModal: {
        profileLabel: '설치할 에이전트',
        desktopTargetFromPackage: '위 패키지에서 이 앱으로 불러옵니다. 모든 에이전트에 동일하게 적용됩니다.'
      }
    },
    backup: {
      backupHelp: '모든 에이전트, 설정, 기억, 스킬, 루틴, 채팅 기록 및 키가 포함된 하나의 파일. 개인적으로 보관하세요.',
      replaces: ['메모리', '성격', '스킬', '채팅', '루틴', '설정', 'API 키와 로그인 정보'],
      gatewayDown: agent =>
        `파일은 도착했지만 ${agent} 기기가 다시 시작되지 않아 봇과 루틴이 실행되지 않습니다. Hermes Cloud 포털에서 기기를 다시 시작하거나 해당 기기에서 \`hermes gateway start\`를 실행하세요.`,
      routinesPaused: (count, agent) =>
        `루틴 ${count}개를 ${agent}에 일시 중지 상태로 가져왔습니다. 각 루틴은 아직 원래 위치에서만 실행됩니다. 옮기려면 루틴 페이지에서 원래 루틴을 일시 중지하고 가져온 루틴을 재개하세요.`
    },
    vault: {
      otpHint:
        '사이트에서 2단계 인증을 켤 때 표시하는 설정 키입니다. 저장하면 에이전트가 인증 코드를 생성할 수 있습니다.'
    },
    notifications: {
      kinds: {
        input: {
          description: '에이전트가 질문을 했거나 비밀번호 또는 비밀 값이 필요합니다.'
        },
        inbox: {
          label: '루틴 결과',
          description: '루틴이 끝났습니다. 받은 결과에서 확인할 수 있습니다.'
        }
      }
    },
    searchPlaceholder: {
      gateway: '기기 연결 검색…',
      sessions: '보관된 채팅 검색…'
    },
    appearance: {
      reactionsDesc:
        'iMessage처럼 메시지에 이모지로 반응할 수 있습니다. 에이전트도 사용자 메시지에 반응할 수 있습니다.',
      tipsDesc:
        '앱과 에이전트가 가끔 팁을 보여 줍니다. 같은 팁은 한 번만 표시됩니다. 처음 30일이 지나면 자동으로 꺼지며 다시 켤 수 있습니다.',
      toursDesc:
        '에이전트가 앱 사용법을 안내하면서 각 단계에 해당하는 부분을 강조 표시합니다. 처음 30일이 지나면 자동으로 꺼지며, 다시 켤 수 있습니다.',
      themeProfileNote: profile => `${profile}에 저장했습니다. 테마는 에이전트별로 설정됩니다.`,
      pet: {
        intro:
          '앱 위에 떠 있는 petdex 마스코트를 입양하세요. 도구가 실행되면 달리고, 작업이 성공하면 기뻐하며, 오류가 나면 시무룩해집니다.'
      },
      sessionDensityTitle: '채팅 목록 밀도',
      sessionDensityDesc: '사이드바에서 채팅 제목 아래에 표시할 정보를 선택합니다.'
    },
    uninstallSection: {
      options: {
        full: {
          description: '앱, 에이전트와 모든 사용자 데이터(설정, 채팅, 루틴, 비밀 정보와 로그)를 제거합니다.'
        }
      }
    },
    memoryLayers: {
      noProviderDesc: '에이전트가 아래 기본 메모리 계층만 사용합니다. 외부 제공업체는 설정 → 메모리에서 선택하세요.',
      builtinDesc:
        'MEMORY.md와 USER.md는 외부 제공업체와 별개로 에이전트가 사용하는 자체 메모리입니다. 두 파일은 채팅에 모두 불러옵니다.',
      selectedDesc: current =>
        `아직 적용되지 않았습니다. 선택을 저장할 때까지 채팅은 ${current} 설정을 계속 사용합니다.`,
      providerDesc: name => `${name}은 기본 레이어 위에 모든 채팅에 자체 리콜을 추가합니다.`
    },
    about: {
      channel: {
        heldBody: v =>
          `이 빌드는 안정 버전 ${v}보다 새롭습니다. 채팅은 이미 ${v}이 열 수 없는 Hermes 런타임을 사용 중이므로, 새 안정 버전이 출시될 때까지 Hermes는 이 빌드를 유지합니다.`
      }
    },
    connections: {
      title: '등록된 기기',
      intro: '이 기기와 원격, SSH 또는 클라우드 연결을 통해 도달 가능한 모든 Hermes 실행 기기를 관리합니다.',
      stagedNote:
        '모든 기기는 연결 상태를 유지합니다. 에이전트, 채팅, 메시징 및 루틴은 해당 기기와 함께 유지되며, 채팅은 한 번에 모두 표시할 수 있습니다.',
      launchModeTitle: '시작 시 마지막 사용된 기기에서 채팅으로 복귀',
      launchModeDesc: '끄기 상태일 경우, 채팅은 기본 기기를 엽니다.',
      searchPlaceholder: '기기 검색…',
      noSearchResults: '검색 조건에 일치하는 기기가 없습니다.',
      kindRemote: '원격 기기',
      kindRemoteDesc: 'HTTP(S)를 통해 도달 가능한 Hermes 실행 기기 — LAN, Tailscale 또는 인터넷.',
      urlTitle: '기기 URL',
      headersTitle: '추가 연결 헤더',
      headersDesc:
        '이 기기への 모든 HTTP 및 WebSocket 요청에 함께 전송됩니다 — Cloudflare Access와 같은 액세스 프록시용 (CF-Access-Client-Id / CF-Access-Client-Secret). 값은 암호화되어 저장됩니다. Hermes가 관리하는 헤더(Authorization, Cookie, Host…)는 무시됩니다.',
      duplicateUrl: (label: string) => `이 기기 URL에 대한 연결이 이미 존재합니다 (“${label}”).`
    },
    managedUpdates: {
      intro:
        'Desktop 관리 SSH 설치 작업을 트랜잭션 방식으로 완료합니다: 실행 중인 채팅이 종료되고, 원격 체크아웃이 업데이트되며, 모든 에이전트가 상관관계 있는 수취금과 함께 복원됩니다.',
      progress: '실행 중인 채팅을 종료하고, 원격 설치를 업데이트하며, 에이전트를 복원 중…',
      scopesRestored: (profiles: string) => `복원된 에이전트: ${profiles}`,
      scopeNotRestored: (profile: string, error: string) => `에이전트 “${profile}” 복원 실패: ${error}`
    },
    gateway: {
      loading: '기기 설정을 불러오는 중...',
      unavailableTitle: '기기 설정이 사용 불가능합니다',
      webappHostDesc:
        '웹앱은 항상 이를 제공하는 기기에서 실행됩니다. 아래에 저장된 연결은 이 기기의 목록으로, Hermes 데스크톱 앱과 공유되며, 다른 기기는 이 기기를 통해 도달합니다.',
      webappOauthPaste: {
        description:
          '로그인 탭이 로드되지 않는 주소로 종료되었을 경우 (이 브라우저가 Hermes 실행 기기에 있지 않음), 해당 주소를 여기에 붙여넣으세요.'
      },
      webAccess: {
        pendingOn: '저장되었습니다. Hermes 재시작 후 웹앱이 사용 가능해집니다.',
        pendingOff: '끄기 상태입니다. Hermes 재시작 전까지 웹앱은 계속 사용 가능합니다.',
        unavailableDetail: reason => `Hermes가 웹앱을 시작하지 못했습니다: ${reason}`,
        restartBusy:
          '저장되었습니다. 채팅이 실행 중이므로 Hermes가 재시작하지 않았습니다. 종료 후 Hermes를 재시작하려면 다시 선택하세요.',
        restartFailed: '저장되었으나 Hermes가 재시작하지 못했습니다. 다시 시도하려면 Hermes를 재시작하세요.',
        restartFailedBecause: reason => `Hermes가 재시작하지 못했습니다: ${reason}`,
        startTimedOut: 'Hermes가 90 초 이내에 웹앱을 시작하지 못했습니다.',
        stopTimedOut: '웹 앱이 90 초 이내에 중지되지 않았습니다.',
        startStages: {
          restarting: '웹 앱을 시작하기 위해 Hermes를 재시작 중입니다.'
        },
        restartGateway: 'Hermes 재시작',
        multiAccount: providers =>
          `${providers}를 통한 로그인으로 여러 계정이 허용될 수 있습니다. 로그인한 모든 사용자는 동일한 채팅, 기억, 에이전트 및 터미널을 공유하며 마치 동일한 사용자처럼 행동합니다. 각 사람에게 고유한 에이전트나 Hermes 설치본을 제공하세요.`
      },
      title: '기기 연결',
      intro:
        '기본값은 로컬입니다.이 앱이 다른 곳에서 Hermes를 실행해야 하는 경우 원격 연결을 사용하세요. 기기를 연결하여 해당 에이전트를 발견할 수 있습니다.',
      localTitle: '로컬 기기',
      localDesc: '이 컴퓨터에서 실행 중인 Hermes 입니다.',
      cloudDesc: '귀하를 위해 호스팅됩니다. 설치할 필요가 없습니다.',
      remoteDesc: '귀하가 운영하는 서버에서 실행 중인 Hermes 입니다.',
      sshDesc: 'SSH를 통해 기기에 연결하세요.',
      remoteTitle: '원격 기기',
      remoteAuthHint:
        '호스팅된 기기는 OAuth 나 사용자 이름 및 비밀번호를 사용하며, 자체 호스팅된 기기는 세션 토큰을 사용할 수 있습니다.',
      probing: '이 기기의 인증 방식을 확인 중입니다…',
      authSignedInPassword:
        '이 기기는 사용자 이름 및 비밀번호를 사용합니다. 현재 로그인되어 있으며 세션이 자동으로 새로고침됩니다.',
      authSignedInOauth: '이 기기는 OAuth를 사용합니다. 현재 로그인되어 있으며 세션이 자동으로 새로고침됩니다.',
      authNeedsPassword: '이 기기는 사용자 이름 및 비밀번호를 사용합니다.이 데스크톱 앱을 승인하려면 로그인하세요.',
      authNeedsOauth: provider =>
        `이 기기는 OAuth를 사용합니다.이 데스크톱 앱을 승인하려면 ${provider}로 로그인하세요.`,
      plainTextConfirmTitle: '접근 토큰을 일반 텍스트로 저장하시겠습니까?',
      keychainEncryptionDesc:
        '기본값은 꺼져 있습니다. 켜져 있으면 접근 토큰 및 로그인 자격 증명은 시스템 키체인(Keychain Access, GNOME Keyring 또는 Windows DPAPI)으로 암호화됩니다. 시스템에서 권한 요청이나 비밀번호 입력을 요구할 수 있습니다. 꺼져 있으면 사용자의 계정만 읽을 수 있는 일반 파일로 저장됩니다.',
      diagnosticsDesc: '파일 관리자에서 desktop.log를 확인하세요. Hermes가 시작되지 않을 때 유용합니다.',
      incompleteTitle: '원격 기기 설정이 완료되지 않았습니다.',
      restartingTitle: '기기 연결을 재시작 중입니다.',
      savedTitle: '기기 설정이 저장되었습니다.',
      reachableTitle: '원격 기기에 연결 가능',
      signedOutMessage: '원격 기기 세션을 지웠습니다.',
      failedLoad: '기기 설정을 불러오는 데 실패했습니다.',
      testFailed: '원격 기기 테스트가 실패했습니다.',
      applyFailed: '기기 설정을 적용하지 못했습니다.',
      saveFailed: '기기 설정을 저장하지 못했습니다.',
      webappHostTitle: 'Hermes 기기'
    },
    profileScope: {
      editsProfile: profile => `이 페이지의 변경 사항은 “${profile}” 에이전트에 적용됩니다.`
    },
    model: {
      tasks: {
        profile_describer: {
          label: '에이전트 설명자',
          hint: '자동 에이전트 설명'
        },
        title_generation: {
          hint: '채팅 제목'
        }
      },
      subagents: {
        routing: {
          modes: {
            profile_routes: {
              label: '에이전트 라우트',
              description: '서브 에이전트는 에이전트의 모델, 스킬 및 키를 사용하여 하나의 에이전트로서 실행됩니다.'
            }
          },
          pluginMissing: '모델 라우트와 에이전트 라우트는 고급 위임 플러그인에서 가져옵니다.',
          pluginDisabled: '고급 위임은 설치되어 있지만 이 에이전트에는 비활성화되어 있습니다.',
          blockedDisabled: '고급 위임이 이 에이전트에서 켜지기 전까지 서브 에이전트는 시작되지 않습니다.',
          profileRoutesTitle: '서브 에이전트가 실행될 수 있는 에이전트',
          profileRoutesHint: '각 선택된 에이전트는 자체 모델, 스킬, 지침 및 키를 가져옵니다.',
          profileEmpty: '아직 다른 에이전트가 없습니다. 에이전트 레일에서 하나를 생성하세요.',
          profileMissing: name => `${name} (에이전트가 더 이상 존재하지 않음)`,
          inactiveProfiles: profile =>
            `에이전트 라우트는 각 서브 에이전트가 실행될 에이전트를 선택합니다. 선택을 하지 않는 서브 에이전트는 “${profile}”로서 실행됩니다.`,
          inactiveProfilesNoDefault:
            '에이전트 라우트는 각 서브 에이전트가 실행될 에이전트를 선택합니다. 선택을 하지 않는 서브 에이전트는 메인 에이전트의 모델을 사용합니다.'
        }
      },
      appliesDesc: '새 채팅에 적용됩니다. 활성 채팅을 핫 스왑하려면 컴포저의 모델 피커를 사용하세요.',
      mainAppliedMessage: model => `새 채팅은 ${model}를 사용합니다.`
    },
    billing: {
      errors: {
        remoteSpendingReconnect: who => `${who} 설정 → 기기에서 다시 연결하여 이 기기의 권한을 다시 승인하세요.`,
        sessionRevoked: {
          message: '로그인이 해제되었습니다. 설정 → 기기에서 다시 로그인하세요.'
        },
        transport: {
          message: '허мес에 도달하기 전에 청구 요청이 실패했습니다.'
        }
      }
    },
    toolsets: {
      browserRealProfile: {
        prompt: {
          body: '에이전트와 앱 내 브라우저 탭 모두에서 이미 로그인 상태로 사이트를 열 수 있도록 기본 브라우저 프로파일의 스냅샷을 사용하여 에이전트가 탐색하게 하세요.'
        },
        description:
          '기본 브라우저의 로그인 및 쿠키를 에이전트가 탐색하는 관리된 스냅샷에 복사하고, 앱 내 브라우저 탭도 해당 정보로 로그인합니다. 라이브 프로파일이 직접 열리지 않으며, 새 채팅에 적용됩니다.',
        enabledMessage: '새 채팅은 기본 브라우저 프로파일의 스냅샷을 사용하여 탐색합니다.',
        disabledMessage:
          '프로파일 스냅샷이 삭제되고 앱 내 브라우저에서 해당 스냅샷이 로그아웃되며, 새 채팅은 깨끗한 브라우저를 사용합니다.'
      },
      modelSelectedMessage: model => `${model}는 새 채팅에 적용됩니다.`,
      terminalBackend: {
        selectedMessage: backend => `터미널 명령은 이제 ${backend}를 통해 실행됩니다. 새 채팅에 적용됩니다.`,
        needsSetupConfirmDescription: detail =>
          `${detail}이 변경 사항 이후 시작되는 채팅은 설정이 완료될 때까지 터미널 또는 파일 도구를 사용할 수 없습니다.`,
        needsSetupConfirmDescriptionGeneric:
          '이 백엔드는 아직 설정되지 않았습니다.이 변경 사항 이후 시작되는 채팅은 설정이 완료될 때까지 터미널 또는 파일 도구를 사용할 수 없습니다.',
        switchedToLocal: '터미널 명령은 이제 로컬에서 실행됩니다. 새 채팅에 적용됩니다.'
      }
    },
    fieldDescriptions: {
      'display.personality': '새 채팅의 기본 어시스턴트 스타일입니다.',
      'memory.memoryEnabled': '미래 채팅을 돕는 내구성 있는 기억을 저장하세요.'
    },
    sessions: {
      loading: '보관된 채팅을 불러오는 중…',
      archivedTitle: '보관된 채팅',
      defaultDirDesc:
        '새 채팅은 이 폴더에서 시작되며, 다른 폴더를 선택하지 않는 한 그대로 적용됩니다. 비워 두면 홈 디렉토리를 사용합니다.',
      failedLoad: '보관된 채팅을 불러올 수 없습니다.'
    },
    localModels: {
      sideloadAlreadyPresent: '이미 다운로드되었습니다.'
    }
  },
  skills: {
    plugins: {
      agentBlurb: '선택한 에이전트에 도구, 훅, 제공업체를 추가하세요. 변경 사항은 Hermes를 다시 시작한 후 적용됩니다.',
      halfDesktopHint: '이 앱은 모든 에이전트에 동일하게 적용됩니다.',
      halfAgentIn: (profile: string) => `에이전트: ${profile}`,
      defaultProfile: '기본 에이전트',
      installAgentHereNoOrigin:
        '이 에이전트에 에이전트 절반이 설치되어 있지 않으며,이 패키지는 수동으로 복사된 것이므로(카탈로그 항목이나 git remote 없음) 여기서 설치할 수 없습니다. 에이전트 디렉토리에 폴더를 복사하거나 Git에서 다시 설치하세요.',
      empty: '이 에이전트에 설치된 플러그인이 없습니다.',
      alreadyInstalled: (name: string) => `${name}는 이미 이 에이전트에 설치되어 있습니다.`,
      updated: (name: string) =>
        `${name}가 현재 카탈로그 핀으로 업데이트되었습니다. 적용하려면 Hermes를 다시 시작하세요.`,
      autoUpdateTip: hours =>
        `Hermes가 확인하는 동안(매 ${hours} 시간마다) 플러그인 업데이트를 자동으로 적용합니다. 업데이트된 코드는 새 채팅에서 로드됩니다.`,
      uninstallConfirmBody: (name: string, profile: string) =>
        `이 작업은 ${profile} 에이전트의 플러그인 파일을 삭제하며, 함께 제공된 데스크톱 절반도 함께 제거됩니다. 언제든지 카탈로그나 Git에서 다시 설치할 수 있습니다.`,
      uninstalled: (name: string) => `${name}가 제거되었습니다. 로드 해제하려면 Hermes를 다시 시작하세요.`,
      settingsForm: {
        secretStoredAs: (env: string) =>
          `에이전트의 .env에 ${env}로 저장되며, config.yaml 에는 절대 저장되지 않습니다. 현재 값을 유지하려면 비워 두세요.`
      }
    },
    remotePluginHint:
      '플러그인을 관리하려면 해당 기기에 이 에이전트를 열어주세요. 플러그인 설치에는 연결된 기기가 사용됩니다.',
    openAgentSettings: '에이전트 설정',
    appliesToNewSessions: name => `${name}는 새 채팅에 적용됩니다.`,
    bulkUpdated: count => `새 채팅을 위해 ${count} ${count === 1 ? 'item' : 'items'}가 업데이트되었습니다.`,
    changesApplyNewSessions: '변경 사항은 새 채팅에 적용됩니다.',
    openToolLibrary: '도구 카탈로그를 탐색하세요'
  },
  starmap: {
    emptyDesc: '에이전트가 작업에 맞춰 스킬과 기억을 구축하면 여기에서 나타납니다.'
  },
  gatewayGroupOpen: {
    lookupFailed: '기기에 이 그룹을 조회할 수 없습니다. 다시 시도하세요.'
  },
  commandCenter: {
    sectionEntries: {
      system: {
        detail: '기기 상태, 로그 및 진단 정보'
      },
      sessions: {
        title: '채팅 패널',
        detail: '채팅을 검색하고, 고정하며, 관리하세요'
      }
    },
    gatewayRunning: '메시징이 실행 중입니다.',
    gatewayStopped: '메시징이 중지되었습니다.',
    restartGateway: 'Hermes 재시작',
    gatewayRestartFailed: 'Hermes 재시작 실패했습니다.',
    sharedGatewayRestartTitle: '모든 에이전트의 Hermes를 재시작하시겠습니까?',
    sharedGatewayRestartDescription: bots => `이 기기상의 모든 에이전트가 다시 연결됩니다: ${bots}`,
    sharedGatewayRestarted: count => `Hermes가 재시작되었습니다 (${count} ${count === 1 ? 'agent' : 'agents'})`,
    searchPlaceholder: '채팅, 뷰, 및 작업 검색',
    goToSession: '채팅으로 이동',
    newSessionInProject: project => `${project}에서 새 채팅 시작`,
    sections: {
      sessions: '채팅'
    },
    nav: {
      newChat: {
        title: '새 채팅',
        detail: '새로운 채팅을 시작합니다'
      },
      artifacts: {
        title: '라이브러리'
      }
    },
    providerSessions: '채팅',
    pinSession: '채팅 고정',
    unpinSession: '채팅 고정 해제',
    exportSession: '채팅 내보내기',
    deleteSession: '채팅 삭제',
    noSessions: '아직 채팅이 없습니다.',
    hermesActiveSessions: (version, count) => `Hermes ${version} · 활성 채팅 ${count}`,
    statSessions: '채팅',
    maintenance: {
      backupDesc: '설정, 기억, 스킬, 및 채팅을 ZIP으로 압축합니다',
      resetUser: '사용자 프로필 초기화'
    }
  },
  messaging: {
    states: {
      gateway_stopped: '메시징이 중지되었습니다.'
    },
    hintPendingRestart: '이 변경사항을 적용하려면 상태 표시줄에서 Hermes를 재시작하세요.',
    sharedListenerUrl: '사용 가능 위치',
    hintGatewayStopped: '연결하려면 상태 표시줄에서 Hermes를 시작하세요.',
    gatewayStopped: '메시징이 중지되었습니다.',
    restartToApply: '이 변경사항은 Hermes를 재시작한 후 적용됩니다.',
    restartToReconnect: '새 인증 정보는 Hermes를 재시작한 후 적용됩니다.',
    appliedLive: '재시작 없이 적용되었습니다.',
    connectingLive: '새 인증 정보로 연결 중입니다.',
    restartNeeded: '저장되었습니다. 메시징 설정을 적용하려면 Hermes를 재시작하세요.',
    relayLink: {
      managedNote: (platform: string) =>
        `팀 게이트웨이가 이 배포에서 메시징을 처리하므로, Hermes는 직접 ${platform} 연결을 각 시작 시 끕니다. 릴레이와 함께 실행하려면 Hermes 서비스의 환경 변수에 GATEWAY_RELAY_ALLOW_DIRECT_PLATFORMS=true를 설정하세요 (직접 연결은 인스턴스가 0으로 축소되는 것을 방지하고 메시지를 두 번 전달할 수 있습니다).`
    },
    telegramQr: {
      savedRestarting: 'Telegram 설정을 저장했습니다. Hermes를 다시 시작하는 중…',
      savedRestartFailed: detail => `Telegram 설정을 저장했지만 Hermes를 다시 시작할 수 없습니다${detail}`
    },
    fieldCopy: {
      DISCORD_HOME_CHANNEL: {
        help: '루틴 결과 및 알림과 같은 능동적 메시지를 보낸 봇이 속한 채널입니다.'
      },
      QQBOT_HOME_CHANNEL: {
        help: '루틴 결과의 기본 채널 또는 그룹입니다.'
      }
    }
  },
  webhooks: {
    disabledBody:
      '웹훅은 채팅 채널과 독립적으로 작동합니다.이 설정을 켜면 들어오는 HTTP 이벤트를 받을 수 있습니다. 웹훅 구독 결과를 Telegram, Discord, Slack 등의 채널에 보낼 때만 채팅 채널이 필요합니다.',
    restarting: 'Hermes 재시작 중입니다...',
    restartNeeded: '웹훅이 활성화되었습니다. 이벤트를 받기 시작하려면 Hermes를 재시작하세요.',
    restartGateway: 'Hermes 재시작',
    restartFailed: (detail: string) => `Hermes를 ${detail} 재시작하지 못했습니다.`,
    enabledRestarting: '웹훅이 활성화되었습니다; Hermes 재시작 중입니다...'
  },
  profiles: {
    close: '에이전트 닫기',
    title: '에이전트',
    count: count => `${count} ${count === 1 ? 'agent' : 'agents'}`,
    search: '에이전트 검색...',
    loading: '에이전트 로딩 중...',
    newProfile: '새 에이전트',
    importProfile: '에이전트 가져오기…',
    exportProfile: '에이전트 내보내기…',
    imported: '에이전트가 가져와졌습니다',
    exported: '에이전트가 내보내졌습니다',
    failedImport: '에이전트 가져오기 실패',
    failedExport: '에이전트 내보내기 실패',
    exportNeedsHost: name =>
      `브라우저가 에이전트 아카이브를 저장할 수 없습니다. Hermes가 실행 중인 기기에서 다음 명령을 실행하세요: hermes profile export ${name}`,
    allProfiles: '모든 에이전트',
    showAllProfiles: '모든 에이전트 표시',
    manageProfiles: '에이전트 관리…',
    connectGateway: '기기 관리…',
    fleet: {
      allOnGateway: '이 기기(로컬 백엔드)의 모든 에이전트',
      gateway: gateway => `${gateway}의 에이전트`,
      localDevice: '이 기기(로컬 백엔드 — Hermes가 누락된 경우 설치하고, 그렇지 않으면 새 채팅을 엽니다)',
      installDeviceDesc:
        '이것은 Hermes를 로컬에 설치한 후 이 컴퓨터에서 새 채팅을 엽니다. 확인하기 전에는 아무것도 설치되지 않습니다.'
    },
    remoteOverride: {
      description: '이 에이전트의 채팅은 이 컴퓨터 대신 선택한 원격 Hermes에서 실행됩니다.',
      collisionWarning: (label: string) =>
        `설정에서 “${label}”이라는 이름의 기기가 이미 존재합니다.이 에이전트 연결은 별개이며 해당 기기를 변경하지 않습니다.`,
      confirmTitle: '이 에이전트를 원격 기기에 연결하시겠습니까?',
      savedTitle: '에이전트가 연결되었습니다',
      menuItem: '원격 기기에 연결…',
      title: profile => `${profile} 을(를) 원격 기기에 연결합니다.`,
      confirmNote: (profile, host) =>
        `${profile}의 새 채팅은 ${host}에서 실행됩니다. 해당 컴퓨터는 이 컴퓨터가 아닌 그 곳에서 명령을 실행하고 파일을 읽습니다. 신뢰할 수 있는 기기에만 연결하세요.`,
      authFailedTitle: '원격 기기가 저장된 토큰을 거부했습니다.'
    },
    defaultProfile: '기본 에이전트',
    defaultDescription: 'Hermes를 여는 경우와 새 채팅에 사용됩니다. 기존 채팅은 해당 에이전트와 함께 유지됩니다.',
    failedSetDefault: '기본 에이전트를 설정하지 못했습니다.',
    noProfiles: '아직 에이전트가 없습니다.',
    selectPrompt: '상세 정보를 보려면 에이전트를 선택하세요.',
    refresh: '에이전트 새로고침',
    refreshing: '에이전트 새로고침 중',
    soulDesc: '이 에이전트의 동작을 안내하는 지침입니다.',
    soulMissing:
      '이 에이전트에는 아직 SOUL.md가 없습니다. 아래에 지침을 추가하고 저장하여 생성하세요. config.yaml의 성격 프리셋은 별도로 관리됩니다.',
    soulPlaceholder: mode => `이 에이전트에 대한 지침입니다.
공백으로 두면 ${mode}의 기본값을 유지합니다.`,
    deleteTitle: '에이전트를 삭제하시겠습니까?',
    createDesc: '각 에이전트는 고유한 지침, 설정, 스킬 및 채팅을 가집니다.',
    cloneFromDesc: '선택한 에이전트의 설정, 스킬 및 SOUL.md 지침을 복사합니다.',
    cloneFromDefaultDesc: '기본 에이전트의 설정, 스킬 및 SOUL.md 지침을 복사합니다.',
    createAction: '에이전트 생성',
    renameTitle: '에이전트 이름 변경',
    renameDescPrefix: '이름 변경은 에이전트의 디렉터리 및 해당 래퍼 스크립트도 함께 업데이트합니다. ',
    displayNameDesc: '앱 전반에 표시되는 이름입니다. 내부 ID는 "default"로 유지됩니다.',
    created: '에이전트 생성됨',
    renamed: '에이전트 이름이 변경되었습니다.',
    deleted: '에이전트가 삭제되었습니다.',
    failedLoad: '에이전트 로딩 실패',
    failedDelete: '에이전트 삭제 실패',
    failedCreate: '에이전트 생성 실패',
    failedRename: '에이전트 이름 변경 실패',
    status: {
      unread: count => (count === 1 ? '읽지 않은 채팅 1 개' : `읽지 않은 채팅 ${count} 개`),
      needsInput: count => (count === 1 ? '답변이 필요한 채팅 1 개' : `${count} 채팅에 답변이 필요합니다`),
      working: count => (count === 1 ? '1 개의 채팅 실행 중' : `${count} 개의 채팅 실행 중`)
    }
  },
  cron: {
    close: '루틴 닫기',
    title: '루틴',
    count: count => `${count} ${count === 1 ? 'routine' : 'routines'}`,
    search: '루틴 검색…',
    loading: '루틴 로딩 중...',
    editJob: '루틴 편집',
    newCron: '새 루틴',
    emptyDescNew: '원하는 시간에 프롬프트를 자동으로 실행하고 결과를 선호하는 목적지로 전송합니다.',
    emptyTitleNew: '아직 루틴이 없습니다',
    actionsTitle: '루틴 작업',
    resume: '루틴 재개',
    pause: '루틴 일시 중지',
    edit: '루틴 편집',
    deleteTitle: '루틴을 삭제하시겠습니까?',
    deleteDescSuffix: ' 영구적으로 삭제됩니다. 이후 실행은 시작되지 않습니다.',
    resumed: '루틴이 재개되었습니다',
    paused: '루틴이 일시 중지되었습니다',
    triggered: '루틴이 트리거되었습니다',
    deleted: '루틴이 삭제되었습니다',
    created: '루틴이 생성되었습니다',
    updated: '루틴이 업데이트되었습니다',
    failedLoad: '루틴 로딩 실패',
    failedUpdate: '루틴 업데이트 실패',
    failedTrigger: '루틴 트리거 실패',
    failedDelete: '루틴 삭제 실패',
    failedSave: '루틴 저장 실패',
    editTitle: '루틴 편집',
    createTitle: '새 루틴',
    createDesc:
      "스케줄에 따라 프롬프트를 자동으로 실행합니다. cron 구문이나 '15 분마다'와 같은 자연스러운 표현을 사용할 수 있습니다.",
    scriptOnlyEditHint: '이 루틴은 AI 프롬프트가 아닌 스크립트를 실행합니다. 루틴 ID:',
    createAction: '루틴 생성',
    tabs: {
      jobs: '채팅'
    },
    blueprints: {
      dialogDesc: '상세 내용을 입력하고 실행 시간을 설정하세요.',
      scheduled: '블루프린트에서 루틴 생성됨'
    }
  },
  sidebar: {
    filter: {
      profile: '에이전트'
    },
    gatewayGroups: {
      grouping: '기기 및 에이전트',
      aliasHint: '표시 이름만 변경되며, 기기와 에이전트 이름은 그대로 유지됩니다.'
    },
    profileRail: '에이전트 레일',
    nav: {
      cron: '루틴',
      'new-session': '새 채팅',
      artifacts: '라이브러리'
    },
    cronJobs: '채팅',
    storageCorrupt: {
      action: '이 에이전트의 Hermes를 종료한 후 파일을 변경하지 않고 확인하거나 스냅샷을 복원하세요:',
      title: '채팅 데이터베이스가 손상되었습니다',
      body: profiles =>
        `Hermes가 ${profiles}의 모든 채팅 이력을 읽을 수 없습니다.이 목록에서 누락된 채팅은 삭제되지 않았으며, 해당 파일이 손상되었습니다.`
    },
    projects: {
      createdInPreviousContext:
        '이전 연결 또는 에이전트에서 생성된 프로젝트입니다. 다시 전환하여 찾으면 IDEA.md가 작성되지 않았습니다.',
      showAllSessions: '모든 채팅 표시',
      moveFailed: '채팅 이동 실패',
      toggle: (label, open) => `${open ? 'Show' : 'Hide'} ${label} 개의 채팅`,
      showAllCount: count => `모든 ${count} 채팅 표시`
    },
    row: {
      ownedByProfile: profile => `에이전트: ${profile}`,
      copyIdFailed: '채팅 ID 복사 실패',
      sessionActions: '채팅 작업',
      sessionRunning: '채팅 실행 중',
      renameTitle: '채팅 이름 변경',
      untitledPlaceholder: '제목 없는 채팅',
      deleteTitle: '채팅 삭제하시겠습니까?',
      deleted: '채팅이 삭제되었습니다'
    },
    searchAria: '채팅 검색',
    searchPlaceholder: '채팅 검색…',
    noMatch: query => `“${query}”에 일치하는 채팅이 없습니다.`,
    sessions: '채팅',
    groupAriaGrouped: '채팅을 단일 목록으로 표시',
    groupAriaUngrouped: '워크스페이스별로 채팅 그룹화',
    showSessions: '채팅 표시',
    groupTitleGrouped: '채팅 그룹 해제',
    projectEmpty: '아직 채팅이 없습니다',
    projectLoadFailed: '채팅 로드 실패',
    noSessions: '아직 채팅이 없습니다',
    noFilterMatches: '이 필터에 일치하는 채팅이 없습니다',
    newSessionIn: label => `${label}에서 새 채팅 시작`
  },
  composer: {
    portalPlaceholders: [
      agent => `${agent}에 대해 무엇이든 물어보세요`,
      agent => `${agent}에 작업을 부여하세요`,
      agent => `${agent}와 함께 루틴을 만드세요`
    ],
    voiceEngineChained: '음성 인식 + 에이전트 음성',
    voiceEngineLive: 'GPT-Live (풀-듀플렉스, 에이전트에게 위임)',
    commandDescs: {
      '/export': '에이전트 설정, 스킬, 테마를 공유 가능한 아카이브로 내보내기',
      '/import': '에이전트 아카이브를 새 에이전트로 가져오기',
      '/goal': '에이전트가 턴을 넘어 달성될 때까지 계속 수행하는 상시 목표를 설정하세요',
      '/profile': '활성 에이전트를 전환하세요',
      '/platform': '중단, 재개 또는 실패한 메시지 연결 상태를 확인하세요',
      '/clear': '새 채팅 시작',
      '/resume': '저장된 채팅 재개',
      '/topic': 'Telegram DM의 주제별 채팅 활성화 또는 확인',
      '/title': '현재 채팅 이름 변경',
      '/handoff': '이 채팅을 메시징 플랫폼으로 위임하세요',
      '/bg': '별도의 백그라운드 채팅에서 프롬프트 실행',
      '/heartbeat': '비활성 시 이 채팅으로 다시 진입하는 주기적 프롬프트 설정',
      '/loop': '이 채팅에서 주기적 간격으로 프롬프트 재실행',
      '/status': '현재 채팅 상태 확인',
      '/model': '이 채팅의 모델을 전환하세요'
    },
    attachUrlDesc: '에이전트가 페이지를 가져와 이번 턴의 컨텍스트로 포함합니다.',
    queueLostDiscardTip:
      '에이전트가 턴 중 재시작되어 이 작업을 완료할 수 없습니다. 대기 중인 턴이 실행되도록 이를 폐기하세요.',
    newSessionPlaceholders: [
      '무엇을 구축하고 있나요?',
      '에이전트에게 작업을 부여하세요',
      '무엇을 고민하고 계신가요?',
      '필요한 것을 설명하세요',
      '무엇을 해결해야 하나요?',
      '어떤 질문이든 물어보세요',
      '목표부터 시작하세요'
    ],
    queueDroppedBody:
      '반복 시도 후 채팅을 재개하지 못해 이 백그라운드 큐 항목이 폐기되었습니다. 큐의 다른 항목에는 영향이 없습니다.',
    browseAllSessions: '모든 채팅 보기…',
    sessionControls: '채팅 제어'
  },
  statusStack: {
    coding: {
      agentShip: '에이전트에게 PR 열기를 요청'
    },
    control: {
      waitSession: target => `채팅 ${target} 대기 중`,
      loopDeferredNotice: '현재 채팅을 제어하는 활성 목표가 있습니다.',
      continuationBusy:
        '목표가 재개되었습니다. 채팅이 바쁘므로 현재 응답을 먼저 중지(Stop 버튼 또는 Esc)한 후 계속하세요.',
      controlUnavailable: msg => `채팅 제어가 사용 불가: ${msg}`
    }
  },
  install: {
    setupChoiceDesc: '이미 Hermes가 실행 중인 기기에 이 앱을 연결하거나,이 컴퓨터에 Hermes를 로컬로 설치하세요.',
    setupChoiceDescLocal: '이 컴퓨터에 Hermes를 설치하거나, 이미 Hermes가 실행 중인 기기에 연결하세요.',
    remoteSetupDesc:
      '기기 URL을 입력하세요. Hermes Desktop이 토큰 또는 브라우저 로그인 중 어떤 것이 필요한지 자동으로 감지합니다.',
    remoteUrlTitle: '기기 URL',
    remoteUrlDesc: '원격인 경우 https://를 포함한 Hermes의 기본 URL을 사용하세요.',
    probing: '기기 인증 감지 중...',
    authNeedsOauth: provider => `이 기기를 테스트하기 전에 ${provider}로 로그인하세요.`,
    enterUrlFirst: '먼저 기기 URL을 입력하세요.',
    tokenDesc: '원격 기기의 Hermes .env 파일에서 세션 토큰을 붙여넣으세요.',
    incompleteSignInTest: 'OAuth를 사용하는 이 기기를 테스트하기 전에 로그인하세요.',
    incompleteTokenTest: '이 기기를 테스트하기 전에 세션 토큰을 입력하세요.',
    connectExistingDesc:
      '세션 토큰 또는 브라우저 로그인을 사용하는 원격 기기를 사용하세요. 로컬 설치는 시작되지 않습니다.',
    remoteUrlPlaceholder: 'https://hermes.example.com'
  },
  onboarding: {
    headerTitle: '에이전트를 설정해 보겠습니다'
  },
  shell: {
    gatewayMenu: {
      gateway: '기기',
      reconnectGateway: '기기 다시 연결',
      machineSettings: '에이전트',
      restartTitle: '이 기기의 Hermes를 재시작하시겠습니까?',
      switchToMachine: '이 기기로 전환',
      restartBody: '이 기기의 실행 중인 프로세스가 중지됩니다. 몇 초 후 자동으로 다시 시작되어 연결됩니다.'
    },
    approvalMode: {
      perProfile: '에이전트별',
      perProfileDescription: '승인 모드는 에이전트별로 설정됩니다. 에이전트를 열어 모드를 변경하세요.'
    },
    statusbar: {
      gateway: '기기',
      gatewayTitle: '기기',
      cron: '채팅',
      openCron: '루틴 열기',
      toggleSessionTimer: '채팅 타이머',
      cacheHitRateTitle: '이 채팅의 프롬프트 캐시 히트율 — 캐시된 토큰은 비용이 적으므로 비율이 높을수록 저렴합니다.'
    }
  },
  rightSidebar: {
    terminalGatewayRemoved: '기기가 제거됨',
    terminalGatewayRemovedBody: '이 터미널이 실행되던 기기가 제거되었으므로 다시 열 수 없습니다.이 탭을 닫으세요.',
    terminalGatewayNoShellBody: '이 기기는 쉘 접근 권한이 없으므로 이 터미널을 다시 열 수 없습니다.이 탭을 닫으세요.'
  },
  preview: {
    saveScopeChanged: '이 초안을 저장하려면 원래 연결과 에이전트로 다시 전환하세요.',
    web: {
      restarting: '에이전트가 서버를 다시 시작 중입니다...',
      askRestart: '에이전트가 서버를 다시 시작하도록 요청하세요',
      lookingRestart: taskId => `에이전트가 다시 시작할 서버를 찾고 있습니다 (${taskId})`,
      restartingMessage:
        '에이전트가 백그라운드에서 작업을 진행 중입니다. 진행 상황을 확인하려면 미리보기 콘솔을 지켜보세요.',
      blankPageBody: '위에서 주소를 입력하여 탐색하거나 에이전트가 페이지를 열도록 요청하세요.',
      finishedRestarting: message => `에이전트가 미리보기 서버${message ? `: ${message}` : ''}를 다시 시작했습니다.`,
      restartFailedMessage: '에이전트가 서버를 다시 시작하지 못했습니다.',
      stillWorking:
        '에이전트는 여전히 작업 중이지만 아직 다시 시작 결과가 도착하지 않았습니다. 서버 명령이 전경에서 실행 중일 수 있습니다.'
    }
  },
  interfaceMode: {
    hint: '에이전트가 할 수 있는 일을 변경하는 것이 아니라 표시되는 내용을 변경합니다.',
    simple: {
      description:
        '에이전트와 대화하기 위한 모드입니다. 사이드바와 채팅만 사용되며 터미널, 파일 또는 차이 비교 패널은 없습니다.'
    }
  },
  assistant: {
    thread: {
      loadingResponse: '에이전트가 응답을 불러오는 중입니다.',
      errorLayers: {
        generic: '에이전트가 이 답변을 완료하지 못했습니다.',
        runtime: '에이전트가 문제를 만났습니다.'
      },
      errorLayerBodies: {
        generic: '에이전트가 답변하는 도중 문제가 발생했습니다. 다시 시도하거나 계속 발생하면 세부 정보를 복사하세요.'
      },
      errorCodes: {
        no_reply: {
          body: '에이전트가 이 턴을 완료했지만 이 창에 답변이 도달하지 않았습니다. 다시 시도하여 다시 보내세요.'
        },
        loop_error: {
          title: '에이전트가 이 단계를 완료하지 못했습니다.'
        },
        SESSION_OWNER_BUSY: {
          title: '이 채팅에서 에이전트가 바쁩니다.'
        },
        cron_session_read_only: {
          title: '이 채팅은 루틴에 속합니다.',
          body: '이 채팅은 루틴만 실행합니다. 귀하의 메시지는 실행되지 않았습니다. 새 채팅을 시작하여 메시지를 보내세요.'
        },
        SESSION_OWNER_UNCONFIRMED: {
          body: '에이전트가 귀하의 메시지를 제시간에 확인하지 못했습니다. 대기열에 있으면 이전 턴이 완료되거나 해결될 때 한 번 실행됩니다. 다시 보내기 전에 채팅을 확인하세요.'
        },
        launch_credentials_unavailable: {
          body: '이 채팅은 이후 변경되거나 제거된 API 키로 시작되었으므로 귀하의 메시지가 전송되지 않았습니다. 열린 채팅은 자동으로 다른 키로 전환되지 않습니다. 현재 키를 사용하려면 새 채팅을 시작하세요.'
        }
      },
      errorToastTitle: '에이전트가 답변을 완료하지 못했습니다.',
      loadingSession: '채팅을 불러오는 중입니다.',
      errorStartNewSession: '새 채팅 시작'
    },
    approval: {
      access: {
        alwaysDescription:
          '폴더를 이 에이전트의 샌드박스에 추가합니다. 이후 채팅에서는 이 폴더의 접근 권한을 다시 요청하지 않습니다.'
      },
      network: {
        alwaysDescription:
          '사이트를 이 에이전트의 허용 목록에 추가합니다. 이후 채팅에서는 이 사이트의 접근 권한을 다시 요청하지 않습니다.'
      },
      timedOutSystemLine:
        '승인 시간이 초과되어 명령을 실행하지 않았습니다. 에이전트에게 다시 시도를 요청하거나 설정 → 안전 → 승인 시간 제한에서 시간을 늘리세요.',
      alwaysDescription: pattern =>
        `“${pattern}” 패턴을 영구 허용 목록(~/.hermes/config.yaml)에 추가합니다. 이 채팅과 이후 채팅에서 이 패턴과 일치하는 명령을 다시 확인하지 않습니다.`,
      allowSession: '이 채팅에서 허용'
    },
    themePicker: {
      basicDetail: '에이전트와 대화하기 위한 공간입니다.'
    },
    catalogInstall: {
      targetProfile: profile => `귀하의 ${profile} 에이전트에 설치합니다.`
    },
    tool: {
      titles: {
        cronjob: {
          done: '루틴',
          pending: '루틴 설정 중',
          pendingAction: '설정 중'
        },
        session_search_recall: {
          done: '채팅 기록 검색 완료',
          pending: '채팅 기록 검색 중'
        }
      }
    },
    mcpSetup: {
      reloadFailed: '서버는 저장되었으나 MCP 도구를 다시 로드하는 데 실패했습니다. 다음 채팅에서 로드됩니다.'
    }
  },
  prompts: {
    sudoInstallDesc:
      '에이전트는 기기에 Agent Screen 패키지(TigerVNC + Xfce)를 설치하기 위해 sudo 비밀번호가 필요합니다.이 비밀번호는 해당 기기에만 전송됩니다.',
    secretDesc: '에이전트가 계속하려면 인증 정보가 필요합니다.',
    vaultSaveDesc: origin =>
      `에이전트가 ${origin} 페이지에 도달했으나 로그인 정보가 없습니다. 여기 한 번 입력하면 이 기기에서 암호화되어 페이지에 채워지며, 모델은 비밀번호를 전혀 보지 못합니다.`,
    vaultCodeDesc: site =>
      `${site}가 일회용 코드를 요청합니다(문자, 이메일 또는 인증 앱). 여기 입력하면 에이전트가 페이지에 입력하며, 모델은 코드를 보지 못합니다.`,
    vaultCodeFootnote:
      '팁:이 로그인과 함께 인증기 키를 설정 → 비밀번호 및 로그인에서 저장하면 에이전트가 코드를 대신 입력해 줍니다.',
    sudoDesc:
      'sudo 비밀번호를 입력하기 전에 명령을 확인하세요. 비밀번호는 실행 중인 에이전트에 전송되며 이 채팅에 캐시됩니다.'
  },
  desktop: {
    profileStatus: current =>
      `에이전트: ${current}. 다른 에이전트와 채팅하려면 /profile <이름>을 사용하거나 "새 채팅" 선택기를 사용하세요.`,
    unknownProfile: '알 수 없는 에이전트',
    noProfileNamed: (target, available) => `"${target}"이라는 에이전트가 없습니다. 사용 가능: ${available}`,
    newChatsProfile: name => `새 채팅은 에이전트 ${name}를 사용합니다.`,
    setProfileFailed: '에이전트 설정 실패',
    resumeStrandedBody:
      '이 채팅 연결이 실패하고 자동 재시도가 포기되었습니다. Hermes가 기기에서 실행 중인지 확인한 후 다시 시도하세요.',
    poolSlotTimeoutBody:
      '이 컴퓨터의 제한을 초과하는 에이전트가 동시에 너무 많습니다. 설정 → 고급에서 제한을 높이거나, 하나가 완료될 때까지 기다린 후 다시 시도하세요.',
    sessionUnavailable: '채팅 사용 불가',
    createSessionFailed: '새 채팅 생성 실패',
    yoloSystem: active => `이 채팅의 YOLO ${active ? 'on' : 'off'}`,
    resumeStrandedTitle: '이 채팅을 로드할 수 없습니다.',
    sessionBusy: '채팅이 바쁨',
    cwdStagedMessage: 'cwd 변경사항이 이 활성 채팅에 적용되려면 데스크톱 백엔드를 재시작하세요.',
    sessionExported: '채팅 내보내기 완료',
    sessionExportFailed: '채팅 내보내기 실패',
    sessionOpenFailed: '이 채팅을 열 수 없습니다.'
  },
  tips: {
    items: {
      skills: {
        text: '스킬은 에이전트가 작업에 필요할 때 로드하는 지시사항 폴더입니다.'
      },
      messaging: {
        title: '에이전트가 책상에서 멀리 있습니다.'
      },
      artifacts: {
        title: '에이전트가 만든 모든 것',
        text: '채팅에서 수집된 모든 이미지, 파일 및 링크가 라이브러리에 저장됩니다.'
      },
      cron: {
        text: '루틴은 프롬프트를 시간당, 매일 밤, 또는 cron 표현식에 따라 실행합니다.'
      },
      profiles: {
        title: '에이전트는 각각 독립적입니다.',
        text: '각 에이전트는 고유한 지시사항, 설정, 메모리 및 채팅을 갖습니다.'
      },
      'command-palette': {
        text: '채팅, 설정, 스킬 및 명령은 모두 팔레트에서 관리됩니다.'
      }
    }
  },
  sessionImport: {
    action: '채팅 가져오기',
    search: '로딩된 채팅 검색',
    scanError: '채팅을 찾을 수 없습니다.',
    emptyHelp: '이 기기에서 Claude Code와 Codex 채팅이 여기에 표시됩니다.',
    searchHelp: '다른 제목이나 폴더를 시도하거나 더 많은 채팅을 로드하세요.',
    more: '더 많은 채팅 로드',
    chooseHelp: 'Hermes에 가져오기 전에 채팅의 이력을 읽을 수 있는 채팅을 선택하세요.'
  },
  titlebar: {
    searchTitle: '채팅, 뷰, 및 작업 검색',
    unreadSessions: count => (count === 1 ? '읽지 않은 채팅 1 개' : `읽지 않은 채팅 ${count} 개`)
  },
  skillDeepLink: {
    installDescription: '이 스킬은 새 채팅에서 사용 가능합니다. 신뢰할 수 있는 출처만 설치하세요.'
  },
  artifacts: {
    search: '라이브러리 검색...',
    refresh: '라이브러리 새로고침',
    refreshing: '라이브러리 새로고침 중',
    indexing: '최근 채팅 출력 인덱싱 중',
    noArtifactsTitle: '라이브러리에 아직 항목이 없습니다.',
    noArtifactsDesc: '생성된 이미지 및 파일 출력은 채팅이 생성할 때 여기에 표시됩니다.',
    failedLoad: '라이브러리 로딩 실패',
    colSession: '채팅'
  },
  artifactPreview: {
    missingTitle: '항목 사용 불가',
    missingBody: '이 항목은 이제 라이브러리에 없습니다.'
  },
  updates: {
    applyStatus: {
      noReturn:
        '백엔드가 다시 온라인으로 돌아오지 않았습니다. 업데이트가 완료되지 않았을 수 있습니다 — Hermes를 실행 중인 기기를 확인하세요.'
    }
  },
  freeTier: {
    busyBody: wait =>
      `Nous 서비스가 바빠서 Hermes가 로그인 처리를 완료하지 못했습니다. ${wait} 초 후 다시 시도하세요. 그 동안 채팅은 여전히 여기에 있습니다.`,
    unreachableBody:
      'Hermes가 Nous 서비스에 연결하지 못해 로그인 처리를 완료하지 못했습니다. 인터넷 연결을 확인하고 다시 시도하세요. 채팅은 여전히 여기에 있습니다.',
    setupFailed: {
      locked: '로그인하지 않으면 이 채팅을 계속할 수 없습니다. 계속하려면 로그인하거나 무료 Nous 계정을 생성하세요.'
    }
  },
  zones: {
    closeRunningBody:
      '이 채팅은 아직 실행 중이거나 입력을 기다리고 있습니다. 탭을 닫으면 숨기지만 진행 상황은 유지되며 사이드바에서 다시 열 수 있습니다.',
    newSessionTab: '새 채팅 탭'
  }
}
