import type { TranslationOverrides } from './define-locale'

export const koCurrent = {
  githubPrLink: {
    stateOpen: '열림',
    branch: '브랜치',
    privateRepo: '비공개 저장소',
    stateMerged: '병합됨',
    stateDraft: '초안',
    stateClosed: '닫힘'
  },
  linearIssueLink: {
    stateTriage: '분류 대기',
    stateBacklog: '백로그',
    stateUnstarted: '할 일',
    stateStarted: '진행 중',
    stateCanceled: '취소됨',
    priorityUrgent: '긴급',
    priorityHigh: '높음',
    priorityMedium: '보통',
    priorityLow: '낮음',
    assignee: '담당자',
    labels: '레이블',
    stateCompleted: '완료',
    priority: '우선순위'
  },
  gatewayAutostart: {
    sectionTitle: '시작',
    title: '로그인할 때 Hermes를 백그라운드에서 실행',
    tooltip:
      '앱을 열지 않아도 예약 작업을 실행하고 휴대폰에 연결할 수 있습니다. 이 설정을 끄면 로그인한 뒤 Hermes를 열어야 합니다.',
    changeLater: '설정 → 게이트웨이에서 언제든지 변경할 수 있습니다.',
    infoLabel: 'Hermes 백그라운드 실행 안내',
    status: {
      updating: '업데이트 중…',
      activeLaunchd: '실행 중 · macOS LaunchAgent',
      activeSystemd: '실행 중 · systemd 사용자 서비스',
      activeWindows: '실행 중 · Windows 로그인 시 시작',
      activeGeneric: '실행 중 · 로그인 서비스 설치됨'
    },
    applyFailed: '백그라운드 실행을 켤 수 없습니다. 나중에 설정에서 변경할 수 있습니다.',
    loadFailed: '백그라운드 실행 설정을 읽을 수 없습니다.',
    saveFailed: '백그라운드 실행 설정을 변경할 수 없습니다.',
    unavailable: {
      managed: '시스템에서 관리하는 설정입니다. 여기서 변경할 수 없습니다.',
      aliasUnavailable: 'Windows 설정 → 앱 → 고급 앱 설정 → 앱 실행 별칭에서 Hermes를 켜고 다시 시도하세요.',
      container: 'Hermes가 컨테이너에서 실행 중이면 사용할 수 없습니다.',
      unsupported: '이 컴퓨터는 로그인 시 Hermes를 백그라운드에서 실행할 수 없습니다.'
    }
  },
  inbox: {
    title: '받은 결과',
    unreadCount: count => `읽지 않음 ${count}건`,
    loading: '결과를 불러오는 중…',
    loadFailed: '결과를 불러올 수 없습니다.',
    emptyTitle: '아직 받은 결과가 없습니다',
    emptyDesc: '이 프로필의 예약 작업이 보낸 결과가 표시됩니다. 예약 작업에서 전송 설정과 최근 실행을 확인하세요.',
    running: '실행 중',
    noPreview: '응답 없이 완료되었습니다.',
    refreshing: '새로고침 중…',
    markReadFailed: '결과를 읽음으로 표시할 수 없습니다.',
    newResultsTitle: count => `새 예약 작업 결과 ${count}건`,
    newResultsBody: '받은 결과를 열어 확인하세요.',
    unread: '읽지 않음',
    refresh: '새로고침'
  },
  firstRun: {
    guide: {
      title: '에이전트 설정',
      resume: '설정 이어서 하기',
      upgradeRequired:
        '채팅을 시작하기 전에 설정하려면 이 컴퓨터의 Hermes를 업데이트해야 합니다. 이 컴퓨터에서 hermes update를 실행한 다음 Hermes를 다시 시작하고 다시 시도하세요. 기존 채팅은 그대로 유지됩니다.',
      intro: '원하는 옵션을 설정하고 채팅을 시작하세요. 설정하는 동안 새 채팅은 생성되지 않습니다.',
      ready: '모델을 사용할 수 있습니다.',
      providerNeeded: '메시지를 보내기 전에 제공업체를 연결하거나 무료 모델을 사용하세요.',
      freeModel: '무료 모델 사용',
      freeUnavailable: '여기서는 무료 모델을 사용할 수 없습니다. 제공업체를 연결하거나 나중에 선택하세요.',
      providers: '제공업체 연결',
      finish: '설정 완료',
      check: '준비 상태 확인',
      privacy: '사용량 통계 공유는 선택 사항입니다.',
      appearance: '모양',
      model: '모델 고르기',
      skip: '설정 건너뛰기',
      back: '뒤로',
      checking: '확인 중…'
    }
  },
  catalog: {
    relevance: '관련도',
    searchCategories: '카테고리 검색',
    noCategoryMatches: query => `‘${query}’에 해당하는 카테고리가 없습니다.`,
    showAllCategories: count => `${count}개 모두 보기`,
    clearSearch: '검색어 지우기'
  },
  chatAgentChip: {
    hideAgentName: '에이전트 이름 숨기기',
    showAgentName: '에이전트 이름 표시'
  },
  boot: {
    webapp: {
      ready: 'Hermes를 사용할 수 있습니다',
      steps: {
        startingConnection: '연결을 시작하는 중',
        startingHermes: 'Hermes를 시작하는 중…'
      }
    },
    failure: {
      browserSignInIncompleteMessage: '브라우저에서 로그인이 완료되지 않았습니다.'
    }
  },
  notifications: {
    configIssues: {
      title: 'config.yaml 설정 오류',
      message: count =>
        `Hermes가 config.yaml에서 문제 ${count}건을 발견했습니다. 수정하기 전까지 해당 설정이 적용되지 않을 수 있습니다.`
    },
    errors: {
      errorPage: status =>
        status === null
          ? '서버에 오류가 발생했습니다. 다시 시도하세요.'
          : `서버에 오류가 발생했습니다(${status}). 다시 시도하세요.`
    }
  },
  promptNotices: {
    sessionCommands: {
      titleSet: (title, queued) => `세션 제목 설정: ${title}${queued ? ' (세션이 준비되면 적용)' : ''}`,
      titleCleared: '세션 제목을 지웠습니다.'
    }
  },
  freePlanLimit: {
    title: '무료 사용 한도에 도달했습니다',
    body: time =>
      (time ? `무료 사용량이 ${time}에 초기화됩니다. ` : '') +
      '월 $20부터 이용할 수 있는 요금제에는 모든 모델에 사용할 수 있는 사용량과 컴퓨터가 꺼져 있어도 작업을 계속하는 Hermes Cloud가 포함됩니다.',
    status: time => (time ? `무료 한도 도달 · ${time} 초기화` : '무료 한도 도달'),
    sendWhenResets: '한도가 초기화되면 보내기',
    sendsAt: time => `${time}에 전송`,
    welcomeBack: '이전에 입력한 프롬프트를 보낼까요?',
    sendPrompt: '이전 프롬프트 보내기',
    viewPlans: '요금제 보기'
  },
  keybinds: {
    actions: {
      'nav.back': '뒤로 가기',
      'nav.forward': '앞으로 가기',
      'agents.new': '새 프로필(프로필 페이지)'
    }
  },
  settings: {
    plugins: {
      installModal: {
        runInBackground: '백그라운드에서 실행'
      }
    },
    vault: {
      editAction: '저장한 항목 편집',
      editTitle: '저장한 항목 편집',
      editDescription: '저장한 비밀 값은 다시 표시되지 않습니다. 기존 값을 유지하려면 입력란을 비워 두세요.',
      updated: '저장한 항목을 업데이트했습니다.',
      keepSecretPlaceholder: '기존 값을 유지하려면 비워 두세요',
      editUnsupported:
        '이 버전에서는 저장한 항목을 편집할 수 없습니다. Hermes를 업데이트하거나 항목을 삭제한 뒤 다시 추가하세요.',
      editConfirm: '변경 사항 저장',
      saving: '저장 중…'
    },
    notifications: {
      kinds: {
        inbox: {
          label: '예약 작업 결과',
          description: '예약 작업이 끝났고, 받은 결과에서 확인할 수 있습니다.'
        }
      }
    },
    appearance: {
      redesign: {
        toolViewTitle: '도구 호출',
        toolViewDesc: '간단히 보기는 도구 원본 데이터를 숨기고, 자세히 보기는 전체 입출력을 표시합니다.',
        introSplashTitle: '시작 화면',
        embedsTitle: '링크 미리보기',
        product: '간단'
      }
    },
    backup: {
      unavailableHere:
        '이 에이전트의 설정은 기기 설정 파일 대신 원격에 저장됩니다. 백업 및 전송은 기기 설정 파일을 사용하므로 이 에이전트에서는 사용할 수 없습니다.',
      routinesPaused: (count, agent) =>
        `예약 작업 ${count}건을 ${agent}에 일시 중지 상태로 가져왔습니다. 각 작업은 아직 원래 위치에서만 실행됩니다. 이전하려면 예약 작업 페이지에서 원래 작업을 일시 중지하고 가져온 작업을 재개하세요.`
    },
    personalities: {
      custom: '사용자 지정…',
      createTitle: '새 성격',
      editTitle: name => `${name} 편집`,
      dialogDescription: '이 설정이 적용되는 에이전트에 저장합니다. 선택한 동안 새 채팅에 적용됩니다.',
      name: '이름',
      namePlaceholder: '예: poet',
      nameHint: '문자, 숫자, 하이픈(-), 밑줄(_)만 사용하세요. 채팅에서는 /personality 명령으로 선택할 수 있습니다.',
      descriptionPlaceholder: '성격 목록에 표시되는 짧은 설명',
      optional: '선택 사항',
      systemPromptPlaceholder: 'Hermes가 어떤 말투로 대화하고 어떻게 행동할지 설명하세요.',
      errors: {
        nameRequired: '이름을 입력하세요.',
        nameInvalid: '공백 없이 문자, 숫자, 하이픈(-), 밑줄(_)만 사용하세요.',
        nameTaken: '같은 이름의 성격이 이미 있습니다.',
        promptRequired: '시스템 프롬프트를 입력하세요.'
      },
      deleteTitle: name => `‘${name}’ 성격을 삭제할까요?`,
      deleteDescription: '현재 선택된 성격이라면 새 채팅에는 성격이 적용되지 않습니다.',
      deleteUnsupported:
        'Hermes 버전이 오래됐거나 패키지 관리자가 설정을 관리해 여기서 성격을 삭제할 수 없습니다. 에이전트 설정이 저장된 곳에서 항목을 삭제하세요.',
      edit: '편집',
      delete: '삭제',
      description: '설명',
      systemPrompt: '시스템 프롬프트',
      cancel: '취소',
      create: '생성',
      save: '저장'
    },
    about: {
      prestageTitle: '백그라운드에서 업데이트 준비',
      prestageDesc: 'Hermes를 사용하는 동안 업데이트를 다운로드하고 준비해 빠르게 다시 시작할 수 있게 합니다.',
      prestageFailed: '백그라운드 업데이트 설정을 저장할 수 없습니다.'
    },
    connections: {
      updateAllConfirmTitle: '모든 기기에서 Hermes를 업데이트할까요?',
      updateAllConfirmDesc:
        '각 기기에서 Hermes를 업데이트하고 다시 시작합니다. 진행 중인 응답은 Hermes가 다시 시작될 때까지 중단됩니다.',
      updateSkippedTargetChanged: '확인한 주소와 현재 주소가 달라 업데이트를 건너뛰었습니다.'
    },
    gateway: {
      webAccess: {
        multiAccount: providers =>
          `${providers} 로그인으로 여러 계정이 접속할 수 있습니다. 로그인한 사람은 모두 같은 채팅, 메모리, 에이전트, 터미널을 사용자 권한으로 이용합니다. 사람마다 별도 프로필이나 Hermes 인스턴스를 사용하세요.`,
        multiAccountDocs: 'Hermes 인스턴스당 소유자 1명'
      },
      userDevice: {
        section: '내 컴퓨터',
        title: '이 컴퓨터에서 실행',
        description:
          'Hermes Cloud 등 다른 곳에서 실행되는 에이전트가 이 컴퓨터에서 명령 실행, 파일 읽기와 편집, 앱 사용을 할 수 있게 합니다. Hermes의 명령 승인 규칙은 계속 적용됩니다.',
        modes: {
          off: '끄기',
          ask: '매번 확인',
          always: '항상 허용'
        },
        status: (os, shell) => `${os} · ${shell}`,
        noGitBash:
          '이 컴퓨터에서 명령을 실행하려면 Git for Windows가 필요합니다. git-scm.com에서 설치하고 Hermes를 다시 시작하세요.',
        computerUseOn: '컴퓨터 사용 기능을 이용할 수 있습니다.',
        computerUseOff: '이 컴퓨터에 컴퓨터 사용 기능이 설치되어 있지 않습니다.',
        failed: '이 설정을 변경할 수 없습니다.'
      },
      cloudBrowserPendingTitle: '브라우저에서 로그인을 완료하세요',
      cloudBrowserPendingDesc: '기본 브라우저에 Hermes Cloud 로그인 페이지를 열었습니다.',
      cloudCopySignInLink: '로그인 링크 복사',
      cloudCancelSignIn: '로그인 취소',
      cloudSignInLinkCopied: '로그인 링크를 복사했습니다',
      cloudSignInLinkCopiedMessage: '브라우저에 붙여넣어 로그인을 계속하세요.'
    },
    keys: {
      customTitle: '사용자 지정 키',
      customHint:
        'Hermes가 직접 정의하지 않는 .env 환경 변수입니다. 스킬, 스크립트, MCP 서버, 사용자 도구에서 사용할 수 있습니다.',
      addCustomKey: '사용자 지정 키 추가',
      customKeyName: '변수 이름',
      customKeyNamePlaceholder: '예: MY_SERVICE_API_KEY',
      customKeyExists: '같은 이름의 변수가 이미 있습니다.',
      invalidKeyName: '문자나 밑줄로 시작하고, 문자·숫자·밑줄만 사용하세요.',
      add: '추가'
    },
    search: {
      menuPlaceholder: '설정 검색…',
      menuLabel: '설정 검색',
      appearancePlaceholder: '모양 설정 검색…',
      advancedPlaceholder: '고급 설정 검색…',
      noResults: query => `‘${query}’에 해당하는 설정이 없습니다.`,
      searchAll: '모든 설정 검색',
      agentPrefix: '에이전트'
    },
    model: {
      subagents: {
        routing: {
          contextExtended: size => `확장(${size})`,
          contextHint: '이 경로에만 더 큰 컨텍스트 창을 사용합니다. 응답마다 요금제 사용량이 더 많이 차감됩니다.',
          contextLabel: '컨텍스트 길이',
          contextStandard: '표준'
        }
      },
      moaNotConnected: '연결되지 않음',
      moaOpenProviders: '공급자 열기'
    },
    billing: {
      buyCredits: {
        portalAction: '크레딧 구매'
      },
      state: {
        paymentMethod: {
          managePaymentMethodAction: '결제 수단 관리',
          manageAction: '관리'
        }
      }
    },
    providers: {
      revokeFailedTitle: '이 기기에서 로그인 정보를 제거했지만 원격 접근 권한을 취소하지 못했습니다.',
      revokeFailedMessage: provider =>
        `${provider} 로그인 정보를 이 기기에서 제거했습니다. 원격 접근 권한은 취소하지 못했습니다.`,
      revokeFailedMessageWithUrl: (provider, url) =>
        `${provider} 로그인 정보를 이 기기에서 제거했습니다. 원격 접근 권한은 취소하지 못했습니다. ${url}에서 접근 권한을 취소하세요.`,
      manageConnections: '연결된 앱 관리',
      signOutLocal: '이 기기에서 로그아웃',
      disconnectAccount: '계정 연결 해제',
      signOutConfirm: '이 계정에 로그인한 다른 기기는 계속 연결됩니다.',
      disconnectConfirm: '제공업체에 대한 Hermes의 접근 권한을 취소하고 이 기기의 로그인 정보를 제거합니다.'
    },
    toolsets: {
      browserRealProfile: {
        unavailable:
          'Hermes가 실행되는 컴퓨터에 Chrome, Edge, Brave, Chromium이 기본 브라우저로 설정되어 있지 않아 복사할 프로필이 없습니다. Cloud 에이전트에는 복사할 브라우저 프로필이 없습니다.',
        unavailableNoProfile:
          'Hermes가 실행되는 컴퓨터에서 기본 브라우저를 아직 열지 않아 프로필이 없습니다. 브라우저를 한 번 열어 프로필을 만든 뒤 다시 시도하세요.'
      }
    },
    nav: {
      keysCustom: '사용자 지정',
      usage: '사용량',
      system: '시스템'
    }
  },
  skills: {
    inventoryScopeHint:
      '설치는 선택한 에이전트와 기기에 적용됩니다. 에이전트별 도구 설정은 에이전트 설정에서 관리합니다. 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유합니다.',
    agentScopeHint: '변경 사항은 이 에이전트에만 적용됩니다. 기존 대화에서는 현재 도구를 계속 사용합니다.',
    toolSecretsHint:
      '이 에이전트가 사용하는 API 키, 엔드포인트, 제공업체입니다. 제공업체 로그인은 여러 에이전트에서 공유할 수 있습니다. 호스팅 커넥터 계정은 같은 Nous 계정을 사용하는 에이전트끼리 공유합니다.',
    openAgentSettings: '프로필 설정',
    openToolLibrary: '도구 라이브러리 둘러보기',
    remotePluginHint:
      '이 프로필이 실행 중인 게이트웨이에서 플러그인을 관리하세요. 플러그인은 연결된 게이트웨이에 설치됩니다.',
    showAllToolsets: count => `${count}개 모두 보기`,
    plugins: {
      restartRequired: '다시 시작 필요',
      restartRequiredTip: '이 플러그인을 적용하려면 Hermes를 다시 시작하세요.',
      restartRequiredToast: name => `${name} 플러그인을 켰습니다. 적용하려면 Hermes를 다시 시작하세요.`,
      restartRequiredBanner: (count, names) =>
        count === 1
          ? `${names} 플러그인을 적용하려면 Hermes를 다시 시작하세요.`
          : `플러그인 ${count}개를 적용하려면 Hermes를 다시 시작하세요. (${names})`,
      checkForUpdates: '업데이트 확인',
      updatesAvailable: count => `플러그인 업데이트 ${count}개`,
      checkFailed: '업데이트를 확인할 수 없습니다.',
      checkUnsupported: '이 백엔드에서는 플러그인 업데이트를 확인할 수 없습니다. Hermes를 업데이트하세요.',
      checkingForUpdates: '확인 중…'
    }
  },
  commandCenter: {
    allAgents: '모든 에이전트',
    portalBilling: '결제와 크레딧은 Portal에서 관리합니다.',
    troubleshooting: '문제 해결',
    activeChats: '진행 중인 채팅',
    agentLabel: '에이전트',
    status: '상태',
    logs: '로그',
    thisDevice: '이 기기',
    versionLabel: '버전'
  },
  messaging: {
    sections: {
      notSetUp: '설정하지 않음',
      setUp: '설정하기'
    },
    filter: '필터',
    filterShow: '표시',
    waitingChip: count => `${count}건 대기 중`,
    turnOn: name => `${name} 켜기`,
    noChanges: '저장할 변경 사항이 없습니다.',
    emptyTitle: '메시징 플랫폼을 찾을 수 없습니다',
    emptyQuery: query => `‘${query}’에 해당하는 플랫폼이 없습니다.`,
    emptyBody: '다른 검색어나 필터를 사용해 보세요.',
    clearConfirmTitle: key => `${key} 값을 지울까요?`,
    clearConfirmDesc: platform => `${platform}에 저장된 값이 삭제됩니다. 복구하려면 값을 다시 붙여넣으세요.`,
    relayLink: {
      unlinkConfirmTitle: '이 계정의 연결을 해제할까요?',
      unlinkConfirmDesc: (account, platform) =>
        `${account} 계정을 다시 연결할 때까지 ${platform}에서 Hermes에 메시지를 보낼 수 없습니다.`
    },
    manage: '관리',
    setUp: '설정하기',
    clearSearch: '검색어 지우기'
  },
  sidebar: {
    filter: {
      hideMessagingChats: '메시징 채팅 숨기기',
      messagingChatsHidden: '메시징 채팅을 숨겼습니다',
      source: '소스'
    },
    nav: {
      inbox: '받은 결과'
    },
    loadOlder: '이전 항목 더 불러오기',
    row: {
      branchTag: branch => `브랜치 ${branch}`,
      alreadyOpen: '이미 열려 있음',
      openInNewTabAlreadyOpen: '이미 열려 있어 새 탭에서 열 수 없습니다.',
      statusNeedsYou: '확인 필요',
      statusDelegatingSimple: count => `${count}개 실행 중`,
      statusDelegatingAdvanced: count => `서브에이전트 ${count}개`,
      statusBackgroundSimple: '실행 중',
      statusBackgroundAdvanced: '백그라운드 작업',
      popoverWorkingSimple: count => `답변 작성 중 · 작업 ${count}개 실행 중`,
      popoverWorkingAdvanced: count => `답변 작성 중 · 서브에이전트 ${count}개 실행 중`,
      popoverDelegatingSimple: count => `마무리 중 · 작업 ${count}개 남음`,
      popoverDelegatingAdvanced: count => `답변 완료 · 서브에이전트 ${count}개 실행 중`,
      taskStatusRunning: '실행 중',
      srDelegatingSimple: count => `답변 완료, 작업 ${count}개가 계속 실행 중`,
      srDelegatingAdvanced: count => `답변 완료, 서브에이전트 ${count}개가 계속 실행 중`,
      srAllTasksDoneSimple: '모든 작업 완료',
      srAllTasksDoneAdvanced: '모든 서브에이전트 실행 완료',
      rollupNeedsYou: count => `${count}건 확인 필요`,
      rollupWorking: count => `${count}건 처리 중`,
      rollupRunning: count => `${count}건 실행 중`,
      statusWorking: '작업 중',
      statusNeedsInput: '입력 필요',
      taskStatusDone: '완료'
    }
  },
  composer: {
    browseAllSessions: '모든 세션 둘러보기…',
    sessionControls: '세션 제어',
    wakeWordLabel: '호출어',
    wakeWordHint: phrase => `시작하려면 “${phrase}”라고 말하세요.`,
    messageHermes: 'Hermes에 메시지 보내기',
    portalPlaceholders: [
      agent => `${agent}에 무엇이든 물어보세요`,
      agent => `${agent}에 작업을 맡겨 보세요`,
      agent => `${agent}를 사용해 작업을 자동화해 보세요`
    ],
    talkToHermes: 'Hermes와 대화하기',
    dictate: '받아쓰기',
    cancelDictation: '받아쓰기 취소',
    stopAndSend: '중지하고 보내기',
    dictationStarted: '받아쓰기를 시작했습니다.',
    dictationAdded: '받아쓴 내용을 메시지에 추가했습니다.',
    dictationCanceled: '받아쓰기를 취소했습니다.',
    hermesWorking: 'Hermes가 작업 중입니다.',
    hermesListening: agent => `${agent}에서 음성을 듣는 중…`,
    hermesTalking: agent => `${agent}에서 답변을 읽는 중…`,
    announceListening: agent => `${agent}에서 음성을 듣는 중입니다.`,
    announceTalking: agent => `${agent}에서 답변을 읽는 중입니다.`,
    hermesMuted: agent => `${agent}에서 음성이 꺼져 있습니다.`,
    voiceConversationEnded: '음성 대화가 끝났습니다.',
    fileAdded: name => `${name} 추가됨`,
    voiceOptions: '음성 옵션',
    voiceSettings: '음성 설정',
    addFilesOrLinks: '파일 또는 링크 추가',
    filesAndPhotos: '파일 및 사진',
    link: '링크',
    attachTipSimple: paste => `파일을 끌어오거나 붙여넣으세요(${paste}).`,
    attachTipAdvanced: '파일은 @, 명령은 /',
    moreOptions: '추가 옵션',
    changeModel: '모델 변경',
    queuedForRun: '전송 대기 · 현재 실행이 끝나면 보냅니다',
    stopAnnouncement: '중지됨'
  },
  statusStack: {
    backgroundTask: '백그라운드 작업',
    subagent: '서브에이전트',
    tasksRunning: count => `작업 ${count}개 실행 중`,
    coding: {
      branchInFolder: (branch, folder) => `${branch} 브랜치 · ${folder}에서 체크아웃됨`,
      sessionBranches: count => `브랜치 ${count}개`,
      sessionBranchesTitle: '이 채팅에서 작업 중인 브랜치',
      mainLane: '이 채팅'
    }
  },
  updates: {
    latestBodyBackendTrack: track => `백엔드가 최신 버전(${track})을 실행 중입니다.`,
    latestBodyBackendAhead: track => `백엔드 버전이 최신 릴리스(${track})보다 높습니다.`,
    restartToUpdate: '다시 시작하여 업데이트',
    updateStagedReady: '업데이트 준비 완료 · 다시 시작하면 적용됩니다',
    updatePreparingBackground: '백그라운드에서 업데이트를 준비하는 중…',
    wait: {
      preflightHeading: count => `작업 ${count}개가 실행 중입니다`,
      preflightBody:
        '진행 중인 작업은 중단하지 않습니다. 지금 업데이트를 시작하면 작업이 모두 끝난 뒤 다시 시작합니다.',
      preflightErrorHeading: '실행 중인 작업을 확인할 수 없습니다',
      retryCheck: '다시 확인',
      updateWhenIdle: '작업이 끝나면 업데이트',
      waitingTitle: '실행 중인 작업이 끝나기를 기다리는 중',
      waitingBody: '진행 중인 작업은 중단하지 않습니다. 모두 끝나면 업데이트를 자동으로 계속합니다.',
      waitingCountdown: remaining => `남은 대기 시간: ${remaining}`,
      waitingForAnswer: '답변 필요',
      openChat: '채팅 열기',
      continueInBackground: '백그라운드에서 계속',
      cancelUpdate: '업데이트 취소',
      cancelling: '취소 중…',
      cancelUnavailable: '업데이트가 이미 적용되기 시작해 취소할 수 없습니다.',
      forceAction: '실행 중인 작업을 중지하고 지금 업데이트',
      forceConfirmTitle: '실행 중인 작업을 중지하고 지금 업데이트할까요?',
      forceConfirmBody: count => `백엔드를 즉시 다시 시작하기 위해 실행 중인 작업 ${count}개를 중단합니다.`,
      forceConfirmAction: '중지하고 지금 업데이트',
      forcing: '실행 중인 작업을 중지하는 중…',
      pillHint: count => (count > 0 ? `대기 중 · ${count}개` : '대기 중'),
      pillTooltip: count => `백엔드 업데이트가 작업 ${count}개를 기다리고 있습니다. 눌러서 확인하세요.`,
      kindChat: '진행 중인 채팅',
      kindRoutine: '예약 작업',
      kindSubagent: '서브에이전트',
      kindProcess: '백그라운드 명령',
      kindWork: '실행 중인 작업',
      keepWaiting: '계속 기다리기'
    }
  },
  onboarding: {
    qwenOAuthDiscontinued:
      'Qwen OAuth 로그인이 종료되었습니다. 터미널에서 이 명령을 실행하고 API 키를 사용하는 Qwen 제공업체를 선택하세요. 그런 다음 돌아와 로그인 완료를 선택하세요.'
  },
  modelPicker: {
    usageBasis: model => `1배는 ${model} 요금 기준`,
    usageMultiplierTip: (multiplier, model) => `요청당 ${model} 대비 약 ${multiplier}배의 요금제 사용량이 차감됩니다.`,
    usageLessTip: model => `요청당 ${model}보다 요금제 사용량이 적게 차감됩니다.`,
    usageFree: '무료'
  },
  shell: {
    modelOptions: {
      extendedContext: size => `컨텍스트 ${size}`
    },
    gatewayMenu: {
      connectionLabel: '연결',
      inferenceLabel: '추론',
      machineStatus: (machine, status) => `${machine} 상태: ${status}`,
      deviceActions: device => `${device} 세부 정보 및 작업`,
      expandAgentsFor: device => `${device}의 에이전트 펼치기`,
      collapseAgentsFor: device => `${device}의 에이전트 접기`,
      openInSettings: '설정에서 열기',
      troubleshootConnection: '연결 문제 해결',
      viewActivity: '활동 보기',
      reconnectDevice: '이 기기에 다시 연결',
      switchToMachine: '이 게이트웨이로 전환',
      restartTitle: '게이트웨이를 다시 시작할까요?',
      restartBody:
        '이 게이트웨이에서 진행 중인 응답을 중단합니다. 잠시 뒤 게이트웨이가 다시 시작되면 자동으로 연결합니다.',
      address: '주소',
      ordering: '정렬',
      checkAgain: '다시 확인',
      machineSettings: '게이트웨이'
    }
  },
  interfaceMode: {
    actions: {
      switchToAdvanced: '고급 모드로 전환',
      switchToSimple: '간단 모드로 전환',
      currentlySimple: '현재 간단 모드',
      currentlyAdvanced: '현재 고급 모드'
    }
  },
  zones: {
    resizePanes: '패널 크기 조절'
  },
  assistant: {
    thread: {
      showNewer: '최신 메시지 보기',
      worked: '작업 완료',
      workedFor: duration => `작업 시간 ${duration}`,
      failedTurnRetry: {
        before: '요청을 처리하지 못했습니다. ',
        action: '다시 보내기',
        after: '를 선택해 요청을 계속할 수 있습니다.'
      },
      errorUpgradePlan: '요금제 업그레이드',
      errorChooseCompressionModel: '압축 모델 선택',
      errorDataPolicyFreeModel: {
        title: '무료 모델에서는 이 채팅을 읽을 수 없습니다',
        body: '이 채팅에는 연결된 앱의 결과가 포함되어 있습니다. 무료 모델은 데이터를 학습에 사용할 수 있습니다. 학습에 사용하지 않는 모델로 업그레이드하거나, 해당 결과 없이 새 채팅을 시작하세요.'
      },
      errorCodes: {
        data_policy_denied: {
          title: '데이터를 학습에 사용하지 않는 모델이 필요합니다',
          body: (provider, model) =>
            `이 채팅에는 연결된 앱의 결과가 있습니다. ${provider}의 ${model || '현재 모델'}에서 데이터를 학습에 사용할 수 있어 Hermes가 결과를 보내지 않았습니다. 데이터를 학습에 사용하지 않는 모델을 선택하거나 새 채팅을 시작하세요.`
        }
      },
      errorConnectProvider: '다른 제공업체 사용',
      pinPrompts: '프롬프트 고정',
      unpinPrompts: '프롬프트 고정 해제'
    },
    approval: {
      device: {
        title: '이 컴퓨터에서 실행할까요?',
        allowOnce: '이번만 허용',
        allowSession: '이 채팅에서 허용',
        badge: '내 컴퓨터',
        badgeHint: '에이전트가 실행되는 기기와 별개로, 사용자의 컴퓨터에서 이 작업을 실행했습니다.',
        deny: '거부',
        sendFailed: '답변을 전송하지 못했습니다'
      }
    },
    tool: {
      notRecordedCalls: count => `추가 도구 호출 ${count}건은 기록되지 않았습니다.`,
      previewSummary: size => `미리보기 표시 중(전체 ${size})`,
      previewSummaryUnknown: '미리보기 표시 중',
      showAllOutput: '전체 보기',
      loadFullOutputFailed: '전체 출력을 불러올 수 없습니다.',
      loadingFullOutput: '불러오는 중…',
      retryLoadFullOutput: '재시도'
    }
  },
  prompts: {
    sudoRequestClosed: '명령이 비밀번호 입력을 기다리다가 종료됐습니다. 명령을 다시 실행하세요.'
  },
  desktop: {
    sessionOpenFailed: '이 세션을 열 수 없습니다.',
    sessionOwnerConflictTitle: '이 채팅을 열 수 없습니다',
    sessionOwnerConflictBody: '같은 ID의 채팅이 이미 열려 있습니다. 먼저 닫거나 새 창에서 여세요.',
    steerAttachmentsIgnoredBody:
      '진행 중인 응답에 지시를 추가할 때는 파일을 첨부할 수 없습니다. /queue를 사용하거나 응답이 끝난 뒤 보내세요.',
    previousImage: '이전 이미지',
    nextImage: '다음 이미지',
    stopRetry: '재시도'
  },
  pageDescriptions: {
    library: '에이전트가 만들거나 저장한 이미지, 파일, 링크를 한곳에서 확인합니다.',
    agent: '에이전트가 할 수 있는 일, 기억하는 내용, 자동 실행 시점을 확인합니다.',
    providers: '에이전트가 사용하는 AI 서비스입니다. 계정으로 로그인하거나 키를 추가하세요.',
    toolsKeys: '웹 검색이나 음성 등 외부 도구를 사용하는 데 필요한 키입니다.',
    mainModel: '새 채팅의 기본 모델, 실패 시 대체 모델, 추론 강도를 설정합니다.',
    behavior: '에이전트의 말투와 채팅에 표시할 내용을 설정합니다.',
    projectsDiscovery: '에이전트가 작업할 위치와 Hermes가 프로젝트를 찾을 폴더를 설정합니다.'
  }
} satisfies TranslationOverrides
