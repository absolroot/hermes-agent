import type { TranslationOverrides } from '../define-locale'
import { introKo } from '../intro-ko'

export const koStartup = {
  intro: introKo,

  appTour: {
    sessions: { title: '내 대화', text: '모든 대화가 여기에 있습니다. 검색하거나 고정하거나 다시 열 수 있습니다.' },
    composer: { title: '여기에 요청하세요', text: '원하는 작업을 말하세요. @를 입력하면 파일을 넣을 수 있습니다.' },
    newSession: { title: '새로 시작', text: '새 세션은 자체 컨텍스트를 가집니다. 작업마다 하나씩 쓰세요.' },
    model: { title: '모델 선택기', text: '어떤 모델이 답할지 고릅니다.' },
    modelLocal: '이 컴퓨터에서 모델을 로컬로 구동할 수 있습니다: 설정 → 공급자 → 로컬 모델.',
    capabilities: { title: '기능', text: 'Hermes가 쓸 수 있는 스킬, 도구, 플러그인입니다. 여기서 더 추가하세요.' },
    messaging: { title: '메시징', text: 'Telegram, Slack, Discord 등에서 Hermes를 부르세요.' },
    rightPane: { title: '작업용 창', text: '파일, 터미널, 리뷰, 앱 내 브라우저를 오른쪽에 엽니다.' }
  },
  firstRun: {
    beats: {
      name: '이름',
      theme: '강조 색상',
      layout: '레이아웃',
      connectors: '앱',
      plugins: '플러그인',
      tour: '투어',
      build: '첫 작업'
    },
    namePlaceholder: '이름',
    useName: name => `“${name}” 사용`,
    install: '설치',
    installed: '설치됨',
    loading: '불러오는 중…',
    noPlugins: '지금 표시할 플러그인이 없습니다.',
    noneChosen: '없음',
    noAnswer: '답변 없음',
    answerRefused: '답변이 수락되지 않음',
    tours: {
      quick: '빠른 투어',
      full: '전부 보여 주세요',
      skip: '건너뛰고 바로 만들어 볼게요'
    },
    skippedAll: '설정 건너뜀',
    skip: '설정 건너뛰기',
    skipTip: '안내 설정을 끝내고 새 대화를 엽니다.',
    skipFailed: '설정을 건너뛰지 못했습니다',
    slashOffTitle: '설정 중에는 슬래시 명령을 쓸 수 없습니다',
    slashOffBody: '설정이 끝나면 평소처럼 작동합니다.',
    localModel: {
      title: '이 컴퓨터에서 모델을 로컬로 구동할 수 있습니다',
      text: (model, size) =>
        `${model}(${size})은(는) 이 컴퓨터 사양으로 구동할 수 있습니다. 무료로 실행되며 대화는 이 컴퓨터에만 남습니다.`,
      setUp: '설정하기',
      notNow: '나중에'
    },
    intro: {
      greeting: '안녕하세요, Hermes입니다.',
      plan: '먼저 환경을 맞춰 드릴게요. 그다음 멋진 걸 하나 해내 봐요.'
    },
    rerun: {
      title: '온보딩 다시 실행',
      description: '현재 모델로 첫 실행 단계를 안내하는 새 설정 대화를 엽니다.',
      action: '다시 실행',
      failed: '온보딩을 시작하지 못했습니다'
    }
  },

  boot: {
    ready: 'Hermes Desktop 준비 완료',
    desktopBootFailedWithMessage: message => `데스크톱 부팅 실패: ${message}`,
    steps: {
      connectingGateway: '데스크톱 게이트웨이에 연결하는 중',
      loadingSettings: 'Hermes 설정을 불러오는 중',
      loadingSessions: '최근 세션을 불러오는 중',
      retryingRemoteBackend: '원격 Hermes 백엔드에 재연결 중…',
      startingDesktopConnection: '데스크톱 연결을 시작하는 중',
      startingHermesDesktop: 'Hermes Desktop을 시작하는 중…'
    },
    errors: {
      backgroundExited:
        '대화를 실행하는 서비스가 예기치 않게 종료되었습니다. 재시작하면 이어갈 수 있습니다 — 대화와 설정은 안전합니다.',
      backgroundExitedDuringStartup: 'Hermes가 시작한 직후 멈췄습니다.',
      backendStopped: 'Hermes가 백그라운드에서 동작을 멈췄습니다',
      restartHermes: 'Hermes 재시작',
      openLogs: '로그 열기',
      desktopBootFailed: 'Hermes를 시작하지 못했습니다',
      gatewayConnectionLost: 'Hermes 연결이 끊겼습니다',
      gatewayConnectionLostDetail:
        '계속 재연결을 시도하고 있습니다. 그동안 읽고 작성할 수 있습니다. 문제가 계속되면 지금 재연결하거나 연결 설정을 확인하세요.',
      reconnectNow: '지금 재연결',
      connectionSettings: '연결 설정',
      gatewaySignInRequired: '원격 Hermes에서 로그아웃되었습니다',
      gatewaySignInRequiredDetail: '다시 로그인하면 연결됩니다. 대화와 설정은 안전합니다.',
      signInAgain: '다시 로그인',
      ipcBridgeUnavailable: 'Hermes Desktop이 자체 백그라운드 계층과 통신하지 못했습니다. 앱을 재시작하세요.'
    },
    causes: {
      exitedEarly: 'Hermes 백그라운드 서비스가 시작 직후 멈췄습니다.',
      timedOut: 'Hermes 백그라운드 서비스가 제때 응답하지 않았습니다.',
      permission: 'Hermes가 데이터 폴더에 쓰지 못했습니다(권한 문제).',
      diskFull: '디스크가 가득 차서 Hermes를 시작하지 못했습니다.',
      portInUse: '다른 프로그램이 Hermes에 필요한 네트워크 포트를 쓰고 있습니다.',
      installMissing: 'Hermes 설치 파일 일부가 없습니다. 설치 복구를 선택해 복원하세요.'
    },
    failure: {
      title: 'Hermes를 시작하지 못했습니다',
      description:
        'Hermes 백그라운드 서비스가 올라오지 않았습니다. 아래 복구 단계를 시도하세요. 여기서 대화나 설정이 삭제되는 일은 없습니다.',
      details: '자세히',
      remoteTitle: '원격 게이트웨이 로그인 필요',
      remoteDescription:
        '원격 게이트웨이 세션이 만료되었습니다. 다시 로그인하면 연결됩니다. 여기서 대화나 설정이 삭제되는 일은 없습니다.',
      webappTitle: 'Hermes에 로그인',
      webappDescription: '이 브라우저를 로그인시키려면 이 컴퓨터에서 hermes webapp을 실행하세요.',
      retry: '재시도',
      repairInstall: '설치 복구',
      useLocalGateway: '로컬 게이트웨이 사용',
      gatewaySettings: '게이트웨이 설정',
      back: '뒤로',
      openLogs: '로그 열기',
      repairHint: '복구는 설치 프로그램을 다시 실행하며, 새 머신에서는 몇 분 걸릴 수 있습니다.',
      bundledReinstallHint:
        '이 번들 설치본은 앱 안에서 스스로 복구할 수 없습니다 — 백엔드를 되살리려면 앱을 다시 설치하세요.',
      reinstallApp: '앱 다시 설치',
      remoteSignInHint: signInLabel =>
        `저장된 원격 브라우저 세션에서 로그아웃한 뒤 ${signInLabel}을(를) 엽니다. 대신 번들 백엔드로 바꾸려면 로컬 게이트웨이를 사용하세요.`,
      signOutAndSignIn: '로그아웃 후 로그인',
      remoteFailureHint: '게이트웨이 설정에서 게이트웨이 URL과 로그인을 확인하거나, 로컬 게이트웨이로 전환하세요.',
      cloudDownTitle: 'Nous Cloud 에이전트가 다운되었습니다',
      cloudDownDescription:
        '이 게이트웨이가 연결하는 Nous 관리형 클라우드 에이전트가 서버 오류를 반환하고 있습니다. 여기서는 재시작할 수 없습니다 — 상태를 확인하거나, 로컬 게이트웨이로 전환하거나, 지원을 요청하세요.',
      cloudDownHint: '아래 버튼은 Nous Portal(인스턴스 상태와 제어)과 지원용 Discord를 엽니다.',
      cloudDownCheckPortal: 'Portal 상태 확인',
      cloudDownDiscord: 'Discord에서 도움 받기',
      hideRecentLogs: '최근 로그 숨기기',
      showRecentLogs: '최근 로그 보기',
      signedInTitle: '로그인됨',
      signedInMessage: '원격 게이트웨이에 재연결 중…',
      signInIncompleteTitle: '로그인이 완료되지 않음',
      signInIncompleteMessage: '인증이 끝나기 전에 로그인 창이 닫혔습니다.',
      signInFailed: '로그인 실패',
      signInToRemoteGateway: '원격 게이트웨이에 로그인',
      signInWithProvider: provider => `${provider}(으)로 로그인`,
      identityProvider: '사용 중인 ID 공급자'
    },
    updateHold: {
      title: '이전 업데이트가 아직 Hermes를 붙잡고 있습니다',
      titleUnverified: 'Hermes가 마지막 업데이트 완료를 확인할 수 없습니다',
      description:
        '업데이트가 아직 바꾸고 있을지 모르는 파일을 불러오지 않도록 Hermes가 시작을 미루고 있습니다. 대기가 끝나면 자동으로 시작합니다.',
      heldByProcess: pid =>
        `업데이트(프로세스 ${pid})는 종료됐지만, 그 업데이트가 시작한 프로세스가 아직 Hermes 설치를 붙잡고 있습니다.`,
      heldUnknown: '업데이트는 종료됐지만, 그 업데이트가 시작한 프로세스가 아직 Hermes 설치를 붙잡고 있습니다.',
      unverified:
        '업데이트 도우미가 지금 Hermes 설치를 누가 쓰고 있는지 확인하지 못했습니다. Hermes가 계속 확인합니다.',
      since: time => `${time}부터 대기 중`,
      lastChecked: time => `마지막 확인 ${time}`,
      recoveryHint:
        '보통 몇 분 안에 풀립니다. 풀리지 않으면 Hermes를 종료하고 남아 있는 git 또는 hermes 프로세스를 끝낸 뒤(또는 컴퓨터를 재시작한 뒤) Hermes를 다시 여세요.',
      checkAgain: '다시 확인',
      quit: 'Hermes 종료',
      openLogs: '로그 열기',
      startAnyway: '그래도 시작…',
      confirmTitle: '업데이트가 아직 붙잡고 있는데 Hermes를 시작할까요?',
      confirmBody:
        '남아 있는 업데이트 프로세스가 아직 Hermes 파일을 바꾸고 있을 수 있습니다. 지금 시작하면 반쯤 업데이트된 설치를 불러올 수 있고, 업데이트를 다시 실행하기 전까지 제대로 동작하지 않을 수 있습니다. Hermes는 이 선택을 로그에 기록하고 업데이트 표시는 그대로 둡니다.',
      confirmKeepWaiting: '계속 기다리기',
      confirmStart: '그래도 시작',
      startAnywayRefused: 'Hermes가 시작하기 전에 설치를 붙잡고 있는 대상이 바뀌었습니다. 확인한 뒤 다시 시도하세요.'
    }
  },

  remoteDisplayBanner: {
    message: reason =>
      `소프트웨어 렌더링 사용 중 — 원격 디스플레이가 감지되었습니다(${reason}). 깜빡임을 막기 위해 GPU 가속을 껐습니다.`
  },

  butterbar: {
    goTo: (index, total) => `알림 ${total}개 중 ${index}번째 보기`,
    legal: {
      before: 'Hermes Agent 이용에는 ',
      terms: '서비스 약관',
      between: ' 및 ',
      privacy: '개인정보 처리방침',
      after: '이 적용됩니다.'
    }
  },
  keepAwakeOffer: {
    title: 'Hermes가 작업하는 동안 컴퓨터가 절전 상태로 들어갔습니다',
    message:
      '작업이 실행되는 동안 Hermes가 컴퓨터 절전을 막을 수 있습니다. 화면은 그대로 꺼지며, 배터리 사용 중에는 절전 상태로 들어갈 수 있습니다.',
    action: '작업 중 절전 방지'
  },
  connectorOffer: {
    heading: '연결한 앱 유지하기',
    body: '무료 Nous 계정으로 로그인하면 Gmail이나 Slack처럼 연결한 앱을 계정에 그대로 유지할 수 있습니다.'
  },

  sendDiagnostics: {
    title: 'Nous에 진단 정보 전송',
    privacyNotice:
      '디버그 번들을 Nous 내부 저장소에 업로드합니다(공개 붙여넣기 서비스가 아닙니다). 시스템 정보(OS, 버전, 공급자, 어떤 API 키가 설정되어 있는지 — 키 자체는 절대 포함하지 않음)와 에이전트·게이트웨이·데스크톱 로그 전체(각 최대 512KB)가 담기며, 여기에는 대화 내용, 도구 출력, 파일 경로가 포함될 가능성이 높습니다. 비밀 정보는 업로드 전에 가려집니다. 번들은 Nous 직원과 허용된 Discord 모더레이터만 볼 수 있고 14일 뒤 자동 삭제됩니다.',
    upload: '업로드',
    uploading: '업로드 중…',
    cancel: '취소',
    close: '닫기',
    copyLink: '링크 복사',
    uploadIdFallback: id => `열람 링크가 반환되지 않았습니다 — 지원팀에 업로드 ID ${id}을(를) 알려주세요`,
    doneTitle: '진단 정보를 보냈습니다',
    doneDescription: '번들이 비공개로 업로드되었습니다. 팀이 로그를 볼 수 있도록 지원 스레드에 아래 링크를 공유하세요.',
    failedTitle: '업로드 실패',
    failedHint:
      '터미널에서 `hermes debug share --nous`를 실행하거나, 업로드 없이 보고서만 출력하려면 `hermes debug share --local`을 실행할 수도 있습니다.',
    handoffLead: '이어서 논의할 곳:',
    links: {
      github: 'GitHub Issues',
      portal: 'Nous Portal 지원',
      discord: 'Discord'
    }
  },
  install: {
    stageStates: {
      pending: '대기 중',
      running: '설치 중',
      succeeded: '완료',
      skipped: '건너뜀',
      failed: '실패'
    },
    oneTimeTitle: 'Hermes를 한 번 설치해야 합니다',
    unsupportedDesc: platform =>
      `${platform}에서는 첫 실행 시 자동 설치를 아직 지원하지 않습니다. 터미널을 열고 아래 명령을 실행한 뒤 이 앱을 다시 실행하세요. 이후 실행부터는 이 단계를 건너뜁니다.`,
    installCommand: '설치 명령',
    copyCommand: '명령 복사',
    viewDocs: '설치 문서 보기',
    installTo: '설치 위치',
    retryAfterRun: '실행했습니다 — 재시도',
    setupChoiceTitle: 'Hermes Desktop 설정',
    setupChoiceDesc: '이미 운영 중인 Hermes 게이트웨이에 이 앱을 연결하거나, 이 컴퓨터에 Hermes를 설치하세요.',
    setupChoiceDescLocal: '이 컴퓨터에 Hermes를 설치하거나, 이미 운영 중인 Hermes 게이트웨이에 연결하세요.',
    useLocalTitle: '이 컴퓨터의 Hermes 사용',
    useLocalDesc: '여기에 Hermes 런타임이 이미 설치되어 있습니다 — 클릭 한 번으로 시작합니다. 내려받는 것은 없습니다.',
    bundledLocalDesc: '이 앱에 포함된 Hermes 런타임을 사용합니다 — 번들 백엔드가 곧 로컬 설치본입니다.',
    connectExistingTitle: '기존 Hermes에 연결',
    connectExistingShort: '기존에 연결',
    connectExistingDesc: '세션 토큰이나 브라우저 로그인으로 원격 백엔드를 사용합니다. 로컬 설치는 시작되지 않습니다.',
    installLocalTitle: 'Hermes를 로컬에 설치',
    installLocalDesc: 'Hermes를 다운로드해 Python 환경을 만들고 이 컴퓨터에서 백엔드를 실행합니다.',
    localStartUnavailable: '로컬 설치를 시작하지 못했습니다. Hermes Desktop을 재시작한 뒤 시도하세요.',
    remoteSetupTitle: '기존 Hermes에 연결',
    remoteSetupDesc:
      '게이트웨이 URL을 입력하세요. Hermes Desktop이 토큰이 필요한지 브라우저 로그인이 필요한지 확인합니다.',
    remoteUrlTitle: '게이트웨이 URL',
    remoteUrlDesc: 'Hermes 게이트웨이의 기본 URL을 사용하세요. 원격이면 https://까지 포함합니다.',
    remoteUrlPlaceholder: 'https://gateway.example.com/hermes',
    probing: '게이트웨이 인증 방식을 확인하는 중...',
    probeError:
      'Hermes가 그 주소에 닿지 못했습니다. URL과 상대 컴퓨터에서 Hermes가 실행 중인지 확인하세요 — 응답이 오면 로그인 방법이 표시됩니다.',
    probeErrorDetails: '자세히',
    identityProvider: '사용 중인 ID 공급자',
    authTitle: '인증',
    authNeedsOauth: provider => `이 게이트웨이를 테스트하기 전에 ${provider}(으)로 로그인하세요.`,
    authSignedIn: '브라우저 로그인을 마쳤습니다.',
    connected: '연결됨',
    signIn: '로그인',
    signInWith: provider => `${provider}(으)로 로그인`,
    enterUrlFirst: '게이트웨이 URL을 먼저 입력하세요.',
    signInIncomplete: '인증이 끝나기 전에 로그인 창이 닫혔습니다.',
    tokenTitle: '세션 토큰',
    tokenDesc: '원격 게이트웨이의 .env 파일에서 세션 토큰을 붙여넣으세요.',
    pasteSessionToken: '세션 토큰 붙여넣기',
    incompleteSignInTest: 'OAuth로 보호된 이 게이트웨이를 테스트하려면 먼저 로그인하세요.',
    incompleteTokenTest: '이 게이트웨이를 테스트하기 전에 세션 토큰을 입력하세요.',
    testConnection: '연결 테스트',
    testSucceeded: (baseUrl, version) => `${baseUrl}에 연결되었습니다${version ? ` (${version})` : ''}.`,
    applyRemote: '적용하고 재연결',
    backToSetup: '뒤로',
    failedTitle: '설치 실패',
    settingUpTitle: 'Hermes Agent 설정 중',
    finishingTitle: '마무리하는 중',
    failedDesc:
      '설정 단계 중 하나가 끝나지 않았습니다. 다른 Hermes가 실행 중이거나, 인터넷 연결이 끊겼거나, 백신이 설치 프로그램을 막았을 때 일어날 수 있습니다. 다른 Hermes 창을 닫고 다시 불러오기를 선택하세요. 또 실패하면 로그를 열어 지원팀에 보내세요.',
    activeDesc:
      '처음 한 번만 하는 설정입니다. Hermes 설치 프로그램이 의존성을 다운로드하고 머신을 구성하고 있습니다. 이후 실행부터는 이 단계를 건너뜁니다.',
    progress: (completed, total) => `${total}단계 중 ${completed}단계 완료`,
    currentStage: stage => ` — 현재: ${stage}`,
    fetchingManifest: '설치 매니페스트를 가져오는 중...',
    error: '오류',
    hideOutput: '설치 출력 숨기기',
    showOutput: '설치 출력 보기',
    lines: count => `${count}줄`,
    noOutput: '아직 출력이 없습니다.',
    cancelling: '취소하는 중...',
    cancelInstall: '설치 취소',
    transcriptSaved: '전체 기록을 다음 위치에 저장했습니다',
    copiedOutput: '복사했습니다!',
    copyOutput: '출력 복사',
    reloadRetry: '다시 불러와 재시도',
    openLogs: '로그 열기'
  },

  onboarding: {
    headerTitle: 'Hermes Agent 설정을 도와드릴게요',
    headerDesc: '대화를 시작하려면 모델 공급자를 연결하세요. 대부분 한 번의 클릭으로 끝납니다.',
    preparingInstall: 'Hermes가 설치를 마무리하고 있습니다. 첫 실행에서는 보통 1분이 채 걸리지 않습니다.',
    starting: 'Hermes를 시작하는 중…',
    setupSlowTitle: '설정이 평소보다 오래 걸리고 있습니다.',
    setupSlowBody: 'Hermes가 아직 백그라운드에서 시작하는 중입니다.',
    continueWithoutSetup: '설정 없이 계속',
    lookingUpProviders: '공급자를 찾는 중...',
    collapse: '접기',
    otherProviders: '다른 공급자',
    haveApiKey: 'API 키가 있습니다',
    chooseLater: '공급자는 나중에 고를게요',
    recommended: '권장',
    connected: '연결됨',
    featuredPitch: '구독 하나로 300개 이상의 프런티어 모델 — Hermes를 쓰는 권장 방식',
    fireworksPitch: '모델 API 직접 연결 — Fireworks가 호스팅하는 프런티어 모델',
    localModelsTitle: '모델을 로컬에서 실행',
    localModelsPitch: '계정이 필요 없습니다 — 모델을 다운로드해 이 머신에서 실행하세요',
    openRouterPitch: '키 하나로 수백 개 모델 — 무난한 기본 선택',
    apiKeyOptions: {
      fireworks: {
        short: '모델 API 직접 연결',
        description: 'Fireworks AI가 호스팅하는 모델에 직접 접근합니다.'
      },
      openrouter: {
        short: '키 하나, 여러 모델',
        description: '키 하나로 수백 개 모델을 제공합니다. 새로 설치했을 때 무난한 기본값입니다.'
      },
      openai: { short: 'GPT 계열 모델', description: 'OpenAI 모델에 직접 접근합니다.' },
      gemini: { short: 'Gemini 모델', description: 'Google Gemini 모델에 직접 접근합니다.' },
      xai: { short: 'Grok 모델', description: 'xAI Grok 모델에 직접 접근합니다.' },
      local: {
        short: '자체 호스팅',
        description: '로컬 또는 자체 호스팅한 OpenAI 호환 엔드포인트에 Hermes를 연결합니다(vLLM, llama.cpp, Ollama 등).'
      }
    },
    backToSignIn: '로그인으로 돌아가기',
    getKey: '키 발급받기',
    replaceCurrent: '현재 값 교체',
    pasteApiKey: 'API 키 붙여넣기',
    localApiKeyPlaceholder: 'API 키(선택 — 엔드포인트가 요구할 때만)',
    localModelNamePlaceholder: '모델 이름(예: command-a-plus-05-2026)',
    couldNotSave: '자격 증명을 저장하지 못했습니다.',
    connecting: '연결 중',
    update: '업데이트',
    flowSubtitles: {
      pkce: '브라우저를 열어 로그인한 뒤 여기서 이어집니다',
      device_code: '브라우저에서 확인 페이지를 엽니다 — Hermes가 자동으로 연결합니다',
      external: '터미널에서 한 번 로그인한 뒤 돌아와 대화하세요'
    },
    startingSignIn: provider => `${provider} 로그인을 시작하는 중...`,
    verifyingCode: provider => `${provider}에서 코드를 확인하는 중...`,
    connectedProvider: provider => `${provider}이(가) 연결되었습니다`,
    connectedPicking: provider => `${provider}이(가) 연결되었습니다. 기본 모델을 고르는 중...`,
    signInFailed: '로그인에 실패했습니다. 재시도하세요.',
    signInExpired:
      '로그인을 마치기 전에 페이지가 만료되었습니다. 재시도해 몇 분 안에 브라우저 단계를 끝내거나, API 키를 대신 사용하세요.',
    signInDidNotFinish: provider =>
      `${provider} 로그인이 끝나지 않았습니다. 인터넷 연결을 확인하고 재시도하거나 다른 공급자를 고르세요.`,
    tryAgain: '재시도',
    useApiKeyInstead: 'API 키 사용',
    errorDetails: '자세히',
    pickDifferentProvider: '다른 공급자 고르기',
    signInWith: provider => `${provider}(으)로 로그인`,
    openedBrowser: provider => `브라우저에서 ${provider}을(를) 열었습니다.`,
    authorizeThere: '그곳에서 Hermes를 승인하세요.',
    copyAuthCode: '인증 코드를 복사해 아래에 붙여넣으세요.',
    pasteAuthCode: '인증 코드 붙여넣기',
    reopenAuthPage: '인증 페이지 다시 열기',
    waitingAuthorize: '승인을 기다리는 중...',
    externalPending: provider =>
      `${provider}은(는) 자체 CLI로 로그인합니다. 터미널에서 이 명령을 실행한 뒤 돌아와 "로그인했습니다"를 선택하세요:`,
    signedIn: '로그인했습니다',
    deviceCodeOpened: provider => `브라우저에서 ${provider}을(를) 열었습니다. 그곳에 이 코드를 입력하세요:`,
    reopenVerification: '확인 페이지 다시 열기',
    copy: '복사',
    defaultModel: '기본 모델',
    freeTier: '무료 등급',
    pro: 'Pro',
    free: '무료',
    price: (input, output) => `100만 토큰당 입력 ${input} / 출력 ${output}`,
    change: '변경',
    startChatting: '시작',
    docs: provider => `${provider} 문서`
  },

  freeTier: {
    providerRowTitle: 'Nous · 무료 등급',
    providerRowPitch: 'Nous 계정으로 로그인하면 더 많은 모델과 도구를 쓸 수 있습니다.',
    readyTitle: 'Hermes가 준비되었습니다.',
    readyCaption: '무료 · 커넥터 포함',
    begin: '시작',
    signInInstead: '대신 Nous 계정으로 로그인',
    otherProviders: '다른 공급자',
    stripTitle: '이제 Nous 무료 추론과 커넥터를 쓸 수 있습니다.',
    stripBody: '모델 선택기를 열어 사용해 보거나 Nous 계정으로 로그인하세요.',
    openModelPicker: '모델 선택기 열기',
    dismiss: '닫기',
    providerName: 'Nous',
    statusLabel: model => `Nous · ${model}`,
    signIn: '로그인',
    signInHeading: 'Nous 계정으로 로그인하면 더 많은 모델과 도구를 쓸 수 있습니다.',
    settingUp: '무료 추론을 설정하는 중…',
    finishInBrowser: '브라우저에서 마무리하세요',
    doNotShare: '공유하지 마세요.',
    openPageAgain: '페이지 다시 열기',
    waiting: '로그인을 기다리는 중…',
    finishingHeading: '로그인을 마무리하는 중…',
    finishingBody: '브라우저에서 승인되었습니다. 계정 토큰을 받아오는 중입니다.',
    signedInAsLabel: '로그인 계정',
    signedIn: '로그인되었습니다.',
    completedBody: '이제 계정에 추론과 도구가 포함됩니다.',
    reconnect: '재연결',
    openConnectors: '커넥터 열기',
    defaultModel: '기본 모델',
    change: '변경',
    done: '완료',
    notNow: '나중에',
    tryAgain: '재시도',
    didNotComplete: '로그인이 끝나지 않았습니다',
    timedOutHeading: '그 로그인 링크가 만료되었습니다',
    timedOutBody: '준비되면 언제든 재시작하세요. 계속 무료 Nous 서비스를 쓰고 있습니다.',
    errorBody: '로그인이 끝나지 않았습니다. 준비되면 재시도하세요.',
    busyHeading: '거의 다 됐습니다',
    busyBody: wait =>
      `Nous 서비스가 바빠서 로그인을 마치지 못했습니다. ${wait} 뒤에 재시도하세요. 그동안 세션은 그대로 유지됩니다.`,
    unreachableBody:
      'Hermes가 로그인을 마치기 위해 Nous 서비스에 닿지 못했습니다. 인터넷 연결을 확인한 뒤 재시도하세요. 세션은 그대로 유지됩니다.',
    alreadySignedInHeading: '이미 로그인되어 있습니다.',
    alreadySignedInBody: '이 Hermes는 이미 Nous 계정에 로그인되어 있습니다.',
    offer: {
      heading: 'Hermes를 계속 사용하세요',
      body: '지금은 무료 사용량을 쓰고 있습니다. Hermes를 계속 쓰다 보면 한도에 걸리기 시작합니다. 무료 Nous 계정으로 로그인하면 더 많은 사용량을 받습니다.',
      signIn: '로그인',
      notNow: '나중에'
    },
    setupFailed: {
      gateClosed:
        '이 버전의 Hermes는 Nous 계정 없이는 시작할 수 없습니다. 로그인하거나 계정을 만드세요. 무료이고 1분이면 됩니다.',
      paused:
        '로그인 없이 Hermes를 쓰는 기능이 잠시 중단되었습니다. Hermes가 계속 확인합니다. 로그인은 무료이며 지금 바로 시작할 수 있습니다.',
      rateLimited: wait =>
        `지금 많은 분이 시작하고 있어 Hermes가 ${wait} 뒤에 재시도합니다. 로그인하면 무료로 기다림 없이 시작할 수 있습니다.`,
      unreachable:
        'Hermes가 Nous 서비스에 닿지 못했습니다. 인터넷 연결을 확인한 뒤 재시도를 누르세요. 또는 당분간 다른 공급자를 연결하세요.',
      serverError:
        'Nous 서비스에 일시적인 문제가 있었습니다. 잠시 후 재시도를 누르거나, 당분간 다른 공급자를 연결하세요.',
      powRequired:
        'Nous 서버가 작업 증명을 요구했지만 아직 이 에이전트에 구현되어 있지 않습니다. 계속하려면 로그인하거나 무료 Nous 계정을 만드세요.',
      locked: '로그인하지 않으면 이 세션을 이어갈 수 없습니다. 계속하려면 로그인하거나 무료 Nous 계정을 만드세요.',
      generic: '로그인 없이는 무료 사용을 설정하지 못했습니다. 로그인은 무료이며, 다른 공급자를 연결해도 됩니다.',
      signInBelow: '로그인은 무료입니다. 아래에서 Nous를 고르세요.',
      tryAgain: '재시도',
      retrying: '재시도 중…'
    }
  }
} satisfies TranslationOverrides
