import { defineFieldCopy } from '@/app/settings/field-copy'

import type { TranslationOverrides } from '../define-locale'

export const koSettings = {
  subpages: {
    appearanceTheme: '테마',
    appearanceTypography: '글꼴',
    appearanceWindowLayout: '창과 레이아웃',
    appearanceChatDisplay: '대화 표시',
    appearancePet: '펫',
    appearanceGeneral: '일반',
    modelMain: '기본 모델',
    modelAuxiliary: '보조 모델',
    modelMoa: 'Mixture of Agents',
    modelFallbacks: '대체 모델',
    chatBehavior: '동작',
    chatAttachments: '첨부 파일',
    workspaceProjects: '프로젝트와 탐색',
    workspaceShell: '셸 환경',
    workspaceFiles: '파일과 실행',
    safetyApprovals: '승인',
    safetyPrivacy: '개인정보와 네트워크',
    safetyCheckpoints: '체크포인트',
    browserProfile: '브라우저 프로필',
    browserNetwork: '로컬 및 사설 URL',
    memoryPersistent: '영구 메모리',
    memoryContext: '컨텍스트와 압축',
    voiceConversation: '음성 대화',
    voiceTranscription: '음성 인식',
    voiceSpeech: '음성 합성',
    advancedRuntime: '에이전트 한도',
    advancedTools: '도구 접근',
    advancedTerminal: '터미널 백엔드',
    advancedOutput: '출력 한도',
    advancedDelegation: '서브에이전트',
    advancedDesktop: '데스크톱과 시작',
    gatewayConnection: '기본 게이트웨이',
    gatewayDevices: '저장된 연결',
    gatewayManagedUpdates: '원격 업데이트',
    gatewayManagedUpdatesUnavailable: '원격 업데이트에는 관리형 SSH 업데이트를 지원하는 데스크톱 버전이 필요합니다.',
    gatewayManagedUpdatesEmpty: '여기서 업데이트를 관리하려면 저장된 연결에 SSH 연결을 추가하세요.',
    keyboardShortcuts: '키 바인딩',
    hudGesture: 'HUD 제스처',
    screenCapture: '화면 캡처',
    notificationAlerts: '데스크톱 알림',
    notificationSounds: '소리',
    archivedSessions: '보관과 보존',
    defaultDirectory: '기본 프로젝트 폴더',
    vaultCredentials: '저장된 자격 증명',
    vaultSources: '비밀번호 관리자',
    appUpdates: '버전과 업데이트',
    uninstall: '제거',
    billingOverview: '개요',
    billingPlans: '요금제'
  },
  closeSettings: '설정 닫기',
  exportConfig: '설정 내보내기',
  importConfig: '설정 가져오기',
  resetToDefaults: '기본값으로 초기화',
  resetConfirm: '모든 설정을 Hermes 기본값으로 초기화할까요?',
  exportFailed: '내보내기 실패',
  resetFailed: '초기화 실패',
  pluginPages: {
    blurb:
      '설치된 플러그인이 추가한 옵션입니다. 플러그인마다 자체 페이지가 있고, 일부는 그 아래에 하위 페이지를 추가합니다.',
    empty: '아직 설정이 있는 플러그인이 없습니다.',
    manage: '플러그인 관리',
    agentSettings: '에이전트 설정',
    pageCount: n => `페이지 ${n}개`,
    missing: '이 플러그인에는 설정 페이지가 없습니다. 비활성화되었거나 제거되었을 수 있습니다.'
  },
  nav: {
    providers: '공급자',
    providerAccounts: '계정',
    providerApiKeys: 'API 키',
    providerCustomEndpoints: '사용자 엔드포인트',
    providerLocalModels: '로컬 모델',
    gateway: '게이트웨이',
    apiKeys: '도구와 키',
    keybinds: '키보드 단축키',
    keysTools: '도구',
    keysSettings: '설정',
    mcp: 'MCP',
    sessions: '세션',
    archivedChats: '보관된 대화',
    about: '정보',
    billing: '결제',
    notifications: '알림',
    vault: '비밀번호와 로그인',
    plugins: '플러그인',
    backup: '백업 및 전송',
    backupOnly: '백업'
  },
  plugins: {
    title: '데스크톱 플러그인',
    openFolder: '데스크톱 플러그인 폴더 열기',
    rescan: '재검색',
    reveal: '파일 관리자에서 보기',

    failed: '실패',
    kinds: { bundled: '내장', disk: '디스크', runtime: '런타임' },
    installModal: {
      installFromGit: 'Git에서 설치',
      reviewRepository: '저장소 살펴보기',
      repoPlaceholder: 'https://github.com/owner/repo',
      title: '플러그인 설치',
      description: '설치하기 전에 이 저장소에 무엇이 들어 있는지 확인하세요.',
      repoLabel: '저장소',
      verified: '검증됨',
      unverified: '미검증',
      reviewedByNous: 'Nous가 검토했습니다.',
      installsAndEnables: profile => `${profile}에 설치하고 바로 켭니다.`,
      installsOnly: profile => `${profile}에 설치합니다.`,
      advanced: '고급',
      versionLabel: '버전',
      reviewedPin: sha => (sha ? `검토된 고정 커밋 ${sha}` : '검토된 고정 커밋'),
      latestCommit: '최신 커밋',
      nothingToInstall: '이 패키지에는 여기에 설치할 것이 없습니다.',
      includesHeading: '이 패키지에 포함된 것',
      agentLabel: '에이전트 플러그인',
      desktopLabel: '데스크톱 UI',
      profileLabel: '설치할 프로필',
      agentTargetLocal: (profile, dir) => `${profile} 백엔드(${dir})에 설치합니다`,
      agentTargetRemote: profile => `연결된 ${profile} 백엔드에 설치합니다`,
      toolsConnected: n => `도구 ${n}개 연결됨`,
      skillsReady: names => (names.length === 1 ? `스킬 ${names[0]} 준비됨` : `스킬 ${names.length}개 준비됨`),
      nextChat: '다음 대화에서 더 많은 도구를 쓸 수 있습니다',
      serverNotConnected: (server, reason) =>
        `MCP 서버 ${server}이(가) 연결되지 않았습니다${reason ? `: ${reason}` : '.'}`,
      missingEnvAction: '설정하기',
      alreadyInstalled: (name: string) => `${name}은(는) 이미 설치되어 있습니다.`,
      desktopTarget: '이 앱의 로컬 desktop-plugins 폴더에 설치합니다',
      desktopTargetFromPackage: '위 패키지에서 이 앱으로 불러옵니다 — 모든 프로필에 동일하게 적용됩니다',
      desktopOnlyNote: '데스크톱 전용 패키지는 백엔드 에이전트 플러그인을 설치하지 않습니다.',
      insecureWarning:
        '이 URL은 안전하지 않거나 로컬 스킴을 사용합니다. 실제 설치에는 https:// 또는 git@ 사용을 권장합니다.',
      securityIntro: '신뢰하는 출처에서만 설치하세요 — 무엇이 추가되는지 보려면 아래 저장소를 확인하세요.',
      sourceHeading: '소스 코드',
      viewRepository: '저장소 보기',
      viewPluginFiles: '플러그인 파일 보기',
      enableAgent: '설치 후 에이전트 플러그인 사용',
      forceReinstall: '강제 재설치(이미 설치되어 있으면 교체)',
      pinToCommit: '커밋 고정(선택)',
      pinToCommitPlaceholder: '40자 전체 커밋 SHA',
      pinToCommitHint:
        '이 SHA로 설치하면 누구나 같은 코드를 받습니다. 이후 플러그인은 다시 고정하기 전까지 업데이트를 거부합니다. 최신 커밋을 쓰려면 비워 두세요.',
      pinToCommitInvalid: '40자 전체 커밋 SHA여야 합니다(브랜치와 태그는 받지 않습니다).',
      install: '설치',
      installing: '설치 중…',
      probing: '저장소를 확인하는 중…',
      probeUnavailable: '이 환경에서는 플러그인 검사를 사용할 수 없습니다.',
      desktopUnavailable: '이 환경에서는 데스크톱 플러그인 설치를 사용할 수 없습니다.',
      selectComponent: '설치할 구성 요소를 하나 이상 선택하세요.',
      agentSuccess: name => `에이전트 플러그인 ${name} 설치됨`,
      desktopSuccess: name => `데스크톱 플러그인 ${name} 설치됨`,
      agentFailed: '에이전트 플러그인 설치 실패',
      installUncertain:
        'Hermes가 설치 결과를 기다리지 않고 중단했지만, 플러그인은 아직 설치 중일 수 있습니다. 이 창을 닫고 플러그인에서 재검색을 실행한 뒤 다시 설치하세요.',
      desktopFailed: '데스크톱 플러그인 설치 실패',
      missingEnv: (name, vars) =>
        `${name}이(가) 설치되었지만 동작하려면 키가 필요합니다: ${vars}. 지금 추가하지 않으면 이 플러그인의 도구가 실패합니다.`,
      installAnyway: '그래도 설치',
      legacyBackendConfirm:
        '이 백엔드는 앱보다 오래된 버전이라, 검토한 버전이 그대로 설치된다고 보장할 수 없습니다. 그동안 저장소가 바뀌었다면 더 새로운 버전이 설치됩니다. 보장을 받으려면 백엔드를 업데이트하세요.',
      partialInstall: sha =>
        sha
          ? `플러그인이 일부만 설치되었습니다: 에이전트 부분은 설치되었지만(커밋 ${sha}), 검토한 뒤 저장소가 바뀌어 데스크톱 부분은 따라가지 못했습니다. 고급에서 강제 재설치를 켜면 두 부분을 표시된 버전으로 교체하고, 취소하면 에이전트 부분만 유지합니다.`
          : '플러그인이 일부만 설치되었습니다: 에이전트 부분은 설치되었지만, 검토한 뒤 저장소가 바뀌어 데스크톱 부분은 따라가지 못했습니다. 고급에서 강제 재설치를 켜면 두 부분을 표시된 버전으로 교체하고, 취소하면 에이전트 부분만 유지합니다.',
      sourceMoved: sha =>
        sha
          ? `검토한 뒤 저장소가 바뀌었습니다. 설치하기 전에 새 버전(커밋 ${sha})을 검토하세요.`
          : '검토한 뒤 저장소가 바뀌었습니다. 새 버전을 읽는 중…'
    }
  },
  vault: {
    title: '비밀번호와 로그인',
    blurb:
      '"GitHub에 로그인해"라고 말하면 에이전트가 대신 로그인합니다. 로그인 페이지를 처음 만나면 그 자리에서 로그인 정보를 물어보고, 그 다음부터는 알아서 처리합니다. 비밀번호는 이 머신에서 암호화되어 페이지에 바로 입력되며, 모델은 절대 보지 못합니다.',
    count: n => `${n}개 저장됨`,
    loadFailed: '보관함 항목을 불러오지 못했습니다',
    empty: '아직 저장된 항목이 없습니다',
    emptyDesc:
      '여기에 미리 넣어둘 필요는 없습니다. 에이전트에게 사이트 로그인을 요청하면 그 자리에서 한 번 물어봅니다. 미리 입력해 두고 싶다면 추가를 사용하세요.',
    add: '추가',
    addTitle: '로그인, 카드, 주소 추가',
    addDescription: '이 머신에 암호화되어 저장됩니다. 에이전트는 비밀번호를 볼 수 없습니다.',
    added: '저장했습니다.',
    adding: '저장 중…',
    addConfirm: '저장',
    kindField: '종류',
    kinds: { login: '로그인', payment: '결제 카드', address: '주소' },
    labelField: '이름표',
    labelPlaceholder: '예: GitHub 업무 계정',
    labelRequired: '이름표는 필수입니다.',
    originField: '사이트 주소',
    originPlaceholder: 'https://github.com',
    originPlaceholderCheckout: 'https://shop.example.com',
    originInvalid: 'https://example.com 같은 올바른 URL을 입력하세요.',
    identifierTypeField: '식별자 유형',
    identifierTypes: { email: '이메일', phone: '전화번호', username: '사용자 이름' },
    identifierField: '식별자',
    identifierShown: identifier => identifier,
    passwordField: '비밀번호',
    loginFieldsRequired: '식별자와 비밀번호는 필수입니다.',
    cardNumberField: '카드 번호',
    cardNameField: '카드 명의',
    expMonthField: '유효 월',
    expYearField: '유효 년',
    cvcField: 'CVC',
    postalField: '우편번호',
    addressLine1Field: '주소 1',
    addressLine2Field: '주소 2',
    cityField: '시/군/구',
    stateField: '시/도',
    countryField: '국가',
    optional: '(선택)',
    createdOn: date => `${date} 추가됨`,
    deleteAction: '저장된 항목 삭제',
    otpField: '인증 앱 키',
    otpPlaceholder: 'Base32 시크릿 또는 otpauth:// 링크',
    otpHint: '2단계 인증을 켤 때 사이트가 보여주는 "설정 키"입니다. 저장해 두면 Hermes가 코드를 직접 생성합니다.',
    twoFactorBadge: '2FA 자동',
    deleteTitle: '이 항목을 삭제할까요?',
    deleteDescription: label => `"${label}"이(가) 삭제됩니다. 취소할 수 없습니다.`,
    deleteConfirm: '삭제',
    sources: {
      title: '비밀번호 관리자',
      blurb:
        '설치된 비밀번호 관리자는 자동으로 인식됩니다. 에이전트가 로그인 정보를 처음 필요로 할 때 잠금 해제를 요청합니다(세션당 한 번). 메모리에는 세션 토큰만 남고, 에이전트는 마스터 비밀번호나 로그인 정보를 볼 수 없습니다.',
      toggleFailed: '비밀번호 관리자를 변경하지 못했습니다',
      notInstalled: name =>
        `감지되지 않았습니다. ${name} 명령줄 도구를 설치하고 로그인하면 Hermes가 자동으로 인식합니다.`,
      disabledDesc: '감지되었지만 Hermes에서 꺼져 있습니다.',
      lockedDesc:
        '감지되었습니다. 로그인 정보가 필요할 때 에이전트가 잠금 해제를 요청하며, 지금 바로 해제할 수도 있습니다.',
      unlockedDesc: '이 세션 동안 잠금 해제되었습니다. 30분간 사용이 없거나 Hermes가 종료되면 자동으로 잠깁니다.',
      statusLocked: '잠김',
      statusNotDetected: '감지 안 됨',
      statusOff: '꺼짐',
      statusUnlocked: '잠금 해제됨',
      unlock: '잠금 해제',
      unlocking: '잠금 해제 중…',
      lock: '잠그기',
      unlocked: name => `${name}이(가) 이 세션 동안 잠금 해제되었습니다.`,
      unlockTitle: name => `${name} 잠금 해제`,
      unlockDescription:
        '마스터 비밀번호를 입력하세요. 이 머신의 비밀번호 관리자에 전달된 뒤 폐기됩니다 — 저장되거나 기록되거나 에이전트에게 보이지 않습니다.',
      masterPasswordPlaceholder: '마스터 비밀번호'
    }
  },
  notifications: {
    title: '알림',
    intro: '앱 내 토스트가 아니라 OS 알림입니다. 기기별로 설정됩니다.',
    enableAll: '알림 사용',
    enableAllDesc: '끄면 아래 알림이 모두 표시되지 않습니다.',
    focusedHint: '완료 알림은 Hermes가 백그라운드에 있을 때만 울립니다.',
    kinds: {
      approval: {
        label: '승인 필요',
        description: '명령이 승인 또는 거부를 기다리고 있습니다.'
      },
      input: {
        label: '입력 필요',
        description: 'Hermes가 질문했거나 비밀번호 또는 비밀 값이 필요합니다.'
      },
      turnDone: {
        label: '응답 준비됨',
        description: 'Hermes가 백그라운드에 있는 동안 턴이 끝났습니다.'
      },
      turnError: {
        label: '턴 실패',
        description: '백그라운드 턴 오류입니다.'
      },
      backgroundDone: {
        label: '백그라운드 작업 완료',
        description: '백그라운드로 보낸 터미널 명령이 끝났습니다.'
      },
      credits: {
        label: '크레딧 알림',
        description: '크레딧 사용이 중지되거나 복구되었습니다.'
      },
      plugin: {
        label: '플러그인 알림',
        description: 'Hermes가 백그라운드에 있는 동안 데스크톱 플러그인이 알림을 보냈습니다.'
      }
    },
    test: '테스트 알림 보내기',
    testTitle: 'Hermes',
    testBody: '알림이 정상 작동합니다.',
    testSent: '테스트를 보냈습니다. 아무것도 보이지 않으면 OS 알림 권한과 집중 모드/방해 금지를 확인하세요.',
    testUnsupported: '이 시스템은 네이티브 알림을 지원하지 않습니다.',
    muteSoundsTitle: '인터페이스 소리 끄기',
    muteSoundsDesc:
      '완료·호출어·사고 중에 자동으로 나는 신호음, 햅틱 피드백, OS 알림 소리를 끕니다. 소리 미리듣기와 음성 답변은 그대로 재생됩니다.',
    completionSoundTitle: '완료 소리',
    completionSoundDesc: '에이전트 턴이 끝날 때 재생됩니다. 프리셋을 고르고 여기서 미리 들어보세요.',
    completionSoundPreview: '미리 듣기',
    browserPermission: {
      allow: '허용',
      states: {
        default: '탭이 백그라운드에 있을 때 이 브라우저에서 알림을 표시합니다. 허용하기 전에는 탭 제목만 깜박입니다.',
        denied: '이 브라우저의 사이트 설정에서 차단되었습니다. 탭 제목은 계속 깜박입니다.',
        granted: '허용됨. 이 탭이 백그라운드에 있을 때 알림이 표시되며 탭 제목도 깜박입니다.',
        insecure: 'Tailscale serve 같은 HTTPS가 필요합니다. 일반 HTTP에서는 탭 제목만 계속 깜박입니다.',
        unsupported: '이 브라우저는 알림을 표시할 수 없습니다. 탭 제목은 계속 깜박입니다.'
      },
      title: '브라우저 알림'
    },
    phonePresence: {
      description:
        '이 창이 사용자가 자리에 있는지에 대해 Hermes에 알려 주는 내용입니다. 휴대폰 알림 플러그인이 이를 어떻게 처리할지 결정합니다.',
      disconnected: '연결되지 않음.',
      title: '휴대폰 알림을 위한 이 컴퓨터',
      unsupported: '이 백엔드의 활동은 휴대폰 알림에 영향을 주지 않습니다.',
      watchingComputer: time =>
        `이 창에서 대화가 열려 있는 동안 Hermes는 이 컴퓨터를 마지막으로 사용한 시점을 전달받습니다. 마지막 입력: ${time} 전.`,
      watchingWindow: time =>
        `이 창에서 대화가 열려 있는 동안 Hermes는 이 창을 마지막으로 사용한 시점을 전달받습니다. 마지막 입력: ${time} 전.`,
      watchingWindowNoInput:
        '이 창에서 대화가 열려 있는 동안 Hermes는 이 창을 마지막으로 사용한 시점을 전달받습니다. 아직 입력이 없습니다.'
    }
  },
  sections: {
    model: '모델',
    chat: '대화',
    appearance: '모양',
    workspace: '작업 공간',
    safety: '안전',
    memory: '메모리와 컨텍스트',
    voice: '음성',
    advanced: '고급'
  },
  searchPlaceholder: {
    about: 'Hermes Desktop 정보',
    config: '설정 검색...',
    gateway: '게이트웨이 연결...',
    keys: 'API 키 검색...',
    mcp: 'MCP 서버 검색...',
    sessions: '보관된 세션 검색...'
  },
  modeOptions: {
    light: { label: '밝게', description: '밝은 데스크톱 화면' },
    dark: { label: '어둡게', description: '눈부심이 적은 작업 환경' },
    system: { label: '시스템', description: 'OS 설정 따르기' }
  },
  appearance: {
    chatTextScaleTitle: '대화 글자 크기',
    chatTextScaleDesc:
      'UI 배율을 기준으로 대화 텍스트와 메시지 편집기 크기를 조정합니다. 사이드바와 컨트롤 크기는 그대로입니다.',
    title: '모양',
    intro: '데스크톱 전용입니다. 모드는 밝기를, 테마는 색상과 대화 화면 구성을 정합니다.',
    colorMode: '색상 모드',
    colorModeDesc: '고정 모드를 고르거나 Hermes가 시스템 설정을 따르게 하세요.',
    toolViewTitle: '도구 호출 표시',
    toolViewDesc: '제품 모드는 원본 도구 데이터를 숨기고, 기술 모드는 입출력 전체를 보여줍니다.',
    hideCodeDiffsTitle: '코드 diff 숨기기',
    hideCodeDiffsDesc: '파일 편집을 코드 없이 추가/삭제 줄 수만 담은 인라인 도구 행으로 표시합니다.',
    hideThreadTimelineTitle: '스레드 타임라인 막대 숨기기',
    hideThreadTimelineDesc: '각 대화 오른쪽 가장자리의 탐색 막대를 숨깁니다.',
    reasoningCollapsedTitle: '추론 기본 접기',
    reasoningCollapsedDesc: '스트리밍된 추론을 직접 열기 전까지 펼치지 않고 보관합니다.',
    textDirectionTitle: '텍스트 방향',
    textDirectionDesc:
      '대화 메시지와 입력창이 방향을 정하는 방식입니다. 자동은 각 문단의 첫 글자를 따르며, 혼합된 문장이 어긋나 보이면 방향을 직접 고르세요. 코드는 항상 왼쪽에서 오른쪽입니다.',
    textDirection: {
      auto: '자동',
      rtl: '오른쪽에서 왼쪽',
      ltr: '왼쪽에서 오른쪽'
    },
    uiScaleTitle: 'UI 배율',
    uiScaleDesc: (percent: number) =>
      `앱 전체의 글자와 컨트롤 크기를 조절합니다. Cmd/Ctrl과 +, -, 0 조합도 동작합니다. 현재: ${percent}%.`,
    sessionDensityTitle: '세션 목록 밀도',
    sessionDensityDesc: '사이드바의 세션 제목 아래에 얼마나 많은 정보를 표시할지 고르세요.',
    sessionDensityCompact: '좁게',
    sessionDensityComfortable: '보통',
    sessionDensityDetailed: '자세히',
    tabStripTitle: '탭 막대',
    tabStripDesc:
      '영역 위에 탭을 표시합니다. 자동은 다른 대화나 타일 영역이 열려 있지 않으면 단일 창에서 탭을 숨깁니다.',
    tabStripAuto: '자동',
    tabStripAlways: '항상',
    tabStripNever: '안 함',
    appActionsTitle: '앱 동작 버튼',
    appActionsDesc:
      '설정, 레이아웃, HUD 버튼을 제목 표시줄 어디에 둘지 정합니다. 오른쪽에 두면 왼쪽에 탭 공간이 생깁니다.',
    appActionsLeft: '왼쪽',
    appActionsRight: '오른쪽',
    terminalFontTitle: '터미널 글꼴',
    terminalFontDesc:
      '데스크톱 터미널에 사용할, 설치된 글꼴을 고르세요. Nerd Font는 Powerlevel10k와 셸 아이콘을 표시합니다. 비워 두면 기본 포함된 JetBrains Mono를 씁니다.',
    terminalFontPlaceholder: 'MesloLGS NF 또는 CSS 글꼴 스택',
    terminalFontPreview: '글리프 미리보기',
    terminalFontReset: '기본값 사용',
    chatFontTitle: '대화 글꼴',
    chatFontDesc:
      '대화와 앱 나머지 부분에 사용할, 설치된 글꼴을 고르세요. OpenDyslexic처럼 가독성을 높이는 글꼴에 유용합니다. 비워 두면 테마 글꼴을 씁니다.',
    chatFontPlaceholder: 'OpenDyslexic 또는 CSS 글꼴 스택',
    chatFontPreview: '미리보기',
    chatFontSample: '다람쥐 헌 쳇바퀴에 타고파. The quick brown fox. 0123456789',
    chatFontReset: '테마 글꼴 사용',
    translucencyTitle: '창 투명도',
    translucencyDesc: '글자를 포함한 창 전체 너머로 바탕 화면이 비칩니다. 밝은 모드와 어두운 모드를 따로 조절합니다.',
    translucencyGlassDesc:
      '무광 유리: 바탕 화면이 부드럽게 흐려져 비치고 글자는 또렷하게 유지됩니다. 밝은 모드와 어두운 모드를 따로 조절합니다.',
    translucencyModeClear: '투명',
    translucencyModeGlass: '유리',
    translucencyTintTitle: '색조',
    translucencyFadeTitle: '흐림',
    translucencyFrostTitle: '서리',
    translucencyFrost: {
      'under-window': '깊게',
      popover: '부드럽게',
      titlebar: '밝게',
      header: '강하게'
    },
    translucencyScopeTitle: '적용 범위',
    translucencyScope: {
      window: '창 전체',
      sidebar: '사이드바만'
    },
    backdropTitle: '대화 배경',
    backdropDesc: '대화 뒤에 흐릿하게 보이는 조각상 이미지입니다.',
    userBubbleTitle: '메시지 말풍선',
    userBubbleDesc: '내가 보낸 메시지의 투명도입니다. 0이면 불투명하고, 100이면 테두리만 남습니다.',
    introSplashTitle: '시작 화면',
    introSplashDesc: '빈 대화에 표시되는 워드마크와 안내 문구입니다.',
    modelPricingTitle: '모델 가격',
    modelPricingDesc: '모델 선택기에 100만 토큰당 입력, 출력, 캐시 읽기 가격을 표시합니다.',
    reactionsTitle: '메시지 반응',
    reactionsDesc: 'iMessage 스타일 이모지 반응 — 메시지에 반응할 수 있고, Hermes도 내 메시지에 반응할 수 있습니다.',
    tipsTitle: '앱 내 팁',
    tipsDesc:
      '앱과 Hermes가 가끔 알려주는 힌트입니다. 각 팁은 한 번만 표시됩니다. 사용 30일이 지나면 자동으로 꺼지며, 다시 켤 수 있습니다.',
    tipsReset: (count: number) => `팁 ${count}개 다시 보기`,
    toursTitle: '가이드 투어',
    toursDesc:
      'Hermes가 앱을 안내하며 각 단계를 강조해 보여줍니다. 사용 30일이 지나면 자동으로 꺼지며, 다시 켤 수 있습니다.',
    composerPopoutTitle: '플로팅 입력창',
    composerPopoutDesc: '입력창을 도크 밖으로 끌어낼 수 있게 합니다. 아래에 고정하려면 끄세요.',
    fileBrowserTitle: '파일 브라우저',
    fileBrowserDesc:
      '작업 공간이 열려 있으면 대화 옆에 파일 브라우저를 표시합니다. 제목 표시줄의 토글로도 바꿀 수 있습니다.',
    vibeHeartsTitle: '하트 효과',
    vibeHeartsDesc: '고맙다고 하거나 하트를 보내면 하트가 떠오릅니다. 위의 메시지 반응과는 별개입니다.',
    embedsTitle: '인라인 임베드',
    embedsDesc:
      '리치 미리보기는 외부 사이트(YouTube, X 등)에서 불러옵니다. 확인은 허용하기 전까지 자리 표시자를 보여주고, 항상은 자동으로 불러오며, 끔은 일반 링크로 둡니다.',
    embedsAsk: '확인',
    embedsAlways: '항상',
    embedsOff: '끔',
    embedsReset: (count: number) => `허용한 서비스 ${count}개 초기화`,
    resumeLastSessionTitle: '실행 시 마지막 대화 다시 열기',
    resumeLastSessionDesc: '켜면 앱을 새로 시작할 때 가장 최근 대화를 다시 엽니다. 끄면 항상 새 대화로 시작합니다.',
    product: '제품',
    productDesc: '간결한 요약과 함께 읽기 쉬운 도구 활동을 보여줍니다.',
    technical: '기술',
    technicalDesc: '원본 도구 인자/결과와 저수준 세부 정보를 포함합니다.',
    themeTitle: '테마',
    themeDesc: '데스크톱 색상 팔레트만 바꿉니다. 선택한 모드가 그 위에 적용됩니다.',
    themeSearchPlaceholder: '내 테마 또는 VS Code 마켓플레이스 검색…',
    themeProfileNote: profile => `${profile} 프로필에 저장됨 — 프로필마다 테마를 따로 유지합니다.`,
    installTitle: 'VS Code에서 설치',
    installDesc:
      '마켓플레이스 확장 id(예: dracula-theme.theme-dracula)를 붙여넣으면 해당 색상 테마를 데스크톱 팔레트로 변환합니다.',
    installPlaceholder: 'publisher.extension',
    installButton: '설치',
    installing: '설치 중…',
    installError: '그 테마를 설치하지 못했습니다.',
    installed: name => `“${name}”을(를) 설치했습니다.`,
    removeTheme: '테마 삭제',
    importedBadge: '가져옴',
    pet: {
      title: '펫',
      intro:
        '앱 위를 떠다니며 Hermes의 동작에 반응하는 petdex 마스코트를 입양하세요 — 도구가 실행되면 뛰고, 성공하면 기뻐하고, 오류가 나면 시무룩해집니다.',
      restartHint:
        '펫을 쓰려면 앱을 재시작해야 합니다 — 이 기능이 추가되기 전에 실행된 앱입니다. Hermes를 종료했다 다시 연 뒤 여기로 돌아오세요.',
      scaleTitle: '크기',
      scaleDesc: '플로팅 마스코트의 크기를 조절합니다. 모든 화면에 즉시 적용됩니다.',
      roamTitle: '돌아다니기',
      roamDesc: '쉬는 동안 펫이 창 안을 스스로 돌아다니게 합니다.',
      chooseTitle: '펫 고르기',
      chooseDesc: '고르면 (필요한 경우) 설치되고 바로 활성화됩니다.',
      searchPlaceholder: '펫 검색…',
      unreachable: 'petdex 갤러리에 연결하지 못했습니다. 연결을 확인한 뒤 이 페이지를 다시 여세요.',
      noMatch: query => `"${query}"에 맞는 펫이 없습니다.`,
      installedTag: '설치됨',
      generatedTag: '생성됨',
      countCapped: (cap, total) => `${total}개 중 ${cap}개 표시 중 — 입력해 범위를 좁히세요.`,
      count: n => `펫 ${n}개.`,
      uninstall: name => `${name} 제거`,
      delete: name => `${name} 삭제`,
      deleteTitle: name => `${name}을(를) 삭제할까요?`,
      deleteBody: '펫이 영구히 삭제됩니다 — 다시 설치할 수 없습니다.',
      deleteConfirm: '삭제',
      rename: name => `${name} 이름 변경`,
      renameTitle: '펫 이름 변경',
      renamePlaceholder: '펫 이름을 지어주세요',
      renameSave: '저장',
      exportPet: name => `${name} 내보내기`,
      adoptFailed: slug => `${slug}을(를) 입양하지 못했습니다`,
      uninstallFailed: slug => `${slug}을(를) 제거하지 못했습니다`,
      renameFailed: slug => `${slug}의 이름을 바꾸지 못했습니다`,
      exportFailed: slug => `${slug}을(를) 내보내지 못했습니다`,
      noneAvailable: '지금 켤 수 있는 펫이 없습니다.',
      turnOnFailed: '펫을 켜지 못했습니다.',
      turnOffFailed: '펫을 끄지 못했습니다.'
    }
  },
  fieldLabels: defineFieldCopy({
    model: '기본 모델',
    modelContextLength: '주 모델 컨텍스트 길이(재정의)',
    fallbackProviders: '대체 모델',
    toolsets: '활성 도구 세트',
    timezone: '시간대',
    display: {
      personality: '성향',
      showReasoning: '추론 블록'
    },
    desktop: {
      repoScanEnabled: '저장소 자동 탐색',
      repoScanRoots: '저장소 탐색 기준 경로',
      repoScanExcludePaths: '저장소 제외 경로'
    },
    agent: {
      maxTurns: '에이전트 최대 단계',
      imageInputMode: '이미지 첨부',
      apiMaxRetries: 'API 재시도',
      serviceTier: '서비스 등급',
      toolUseEnforcement: '도구 사용 강제'
    },
    terminal: {
      cwd: '작업 디렉터리',
      backend: '실행 백엔드',
      timeout: '명령 제한 시간',
      persistentShell: '영구 셸',
      envPassthrough: '환경 변수 전달',
      dockerImage: 'Docker 이미지',
      singularityImage: 'Singularity 이미지',
      modalImage: 'Modal 이미지',
      daytonaImage: 'Daytona 이미지'
    },
    fileReadMaxChars: '파일 읽기 한도',
    toolOutput: {
      maxBytes: '터미널 출력 한도',
      maxLines: '파일 페이지 한도',
      maxLineLength: '줄 길이 한도'
    },
    codeExecution: {
      mode: '코드 실행 방식'
    },
    approvals: {
      mode: '승인 방식',
      timeout: '승인 제한 시간',
      mcpReloadConfirm: 'MCP 재적재 확인'
    },
    commandAllowlist: '명령 허용 목록',
    security: {
      redactSecrets: '비밀 값 가리기',
      allowPrivateUrls: '사설 URL 허용'
    },
    browser: {
      allowPrivateUrls: '브라우저 사설 URL',
      autoLocalForPrivateUrls: '사설 URL은 로컬 브라우저 사용',
      useRealProfile: '실제 브라우저 프로필 사용'
    },
    checkpoints: {
      enabled: '파일 체크포인트',
      maxSnapshots: '체크포인트 한도'
    },
    voice: {
      maxRecordingSeconds: '최대 녹음 길이',
      autoTts: '응답 음성 출력',
      voiceChatMode: '음성 대화 방식',
      gptLive: {
        voice: 'GPT-Live 음성',
        instructions: 'GPT-Live 페르소나'
      }
    },
    stt: {
      enabled: '음성 인식',
      echoTranscripts: '인식 결과 표시',
      provider: '음성 인식 공급자',
      streaming: '실시간 인식',
      local: {
        model: '로컬 인식 모델',
        language: '인식 언어'
      },
      openai: {
        model: 'OpenAI STT 모델',
        streamingModel: 'OpenAI 실시간 인식 모델'
      },
      groq: {
        model: 'Groq STT 모델'
      },
      mistral: {
        model: 'Mistral STT 모델'
      },
      xai: {
        model: 'xAI STT 모델'
      },
      deepinfra: {
        model: 'DeepInfra STT 모델'
      },
      elevenlabs: {
        modelId: 'ElevenLabs STT 모델',
        languageCode: 'ElevenLabs 언어',
        tagAudioEvents: '음향 이벤트 태그',
        diarize: '화자 분리'
      }
    },
    tts: {
      provider: '음성 합성 공급자',
      edge: {
        voice: 'Edge 음성'
      },
      openai: {
        model: 'OpenAI TTS 모델',
        voice: 'OpenAI 음성'
      },
      elevenlabs: {
        voiceId: 'ElevenLabs 음성',
        modelId: 'ElevenLabs 모델'
      },
      xai: {
        voiceId: 'xAI(Grok) 음성',
        language: 'xAI 언어',
        speed: 'xAI 재생 속도',
        autoSpeechTags: 'xAI 자동 음성 태그',
        optimizeStreamingLatency: 'xAI 스트리밍 지연 최적화',
        sampleRate: 'xAI 샘플레이트',
        bitRate: 'xAI 비트레이트'
      },
      minimax: {
        model: 'MiniMax TTS 모델',
        voiceId: 'MiniMax 음성'
      },
      mistral: {
        model: 'Mistral TTS 모델',
        voiceId: 'Mistral 음성'
      },
      gemini: {
        model: 'Gemini TTS 모델',
        voice: 'Gemini 음성'
      },
      neutts: {
        model: 'NeuTTS 모델',
        device: 'NeuTTS 장치'
      },
      kittentts: {
        model: 'KittenTTS 모델',
        voice: 'KittenTTS 음성'
      },
      piper: {
        voice: 'Piper 음성'
      },
      deepinfra: {
        model: 'DeepInfra TTS 모델',
        voice: 'DeepInfra 음성'
      }
    },
    memory: {
      memoryEnabled: '영구 메모리',
      userProfileEnabled: '사용자 프로필',
      memoryCharLimit: '메모리 예산',
      userCharLimit: '프로필 예산',
      provider: '메모리 공급자'
    },
    context: {
      engine: '컨텍스트 엔진'
    },
    compression: {
      enabled: '자동 압축',
      threshold: '압축 임계값',
      codexGpt55Autoraise: 'Codex 압축 임계값 자동 상향',
      targetRatio: '압축 목표',
      protectLastN: '보호할 최근 메시지'
    },
    auxiliary: {
      compression: {
        timeout: '압축 모델 제한 시간(초)'
      }
    },
    delegation: {
      model: '서브에이전트 모델',
      provider: '서브에이전트 공급자',
      maxIterations: '서브에이전트 턴 한도',
      maxConcurrentChildren: '병렬 서브에이전트',
      childTimeoutSeconds: '서브에이전트 제한 시간',
      reasoningEffort: '서브에이전트 추론 강도'
    },
    updates: {
      nonInteractiveLocalChanges: '앱 내 업데이트 시 로컬 변경 처리'
    }
  }),
  fieldDescriptions: defineFieldCopy({
    model: '입력창에서 다른 모델을 고르지 않으면 새 대화에 사용됩니다.',
    modelContextLength:
      '주 대화 모델의 감지된 컨텍스트 길이만 재정의합니다(토큰). 0으로 두면 선택한 모델의 감지 값을 사용합니다. 보조/MoA 모델에는 영향을 주지 않습니다.',
    fallbackProviders: '기본 모델이 실패할 때 시도할 백업 provider:model 항목입니다.',
    display: {
      personality: '새 세션의 기본 어시스턴트 어조입니다.',
      showReasoning: '백엔드가 제공할 때 추론 영역을 표시합니다.'
    },
    desktop: {
      repoScanEnabled: '로컬 폴더에서 Git 저장소를 탐색해 프로젝트에 표시합니다.',
      repoScanRoots: '탐색할 폴더입니다. 비워 두면 홈 디렉터리를 탐색합니다.',
      repoScanExcludePaths: '저장소 탐색에서 제외할 폴더와 그 하위 경로입니다.'
    },
    timezone: 'IANA 시간대 식별자입니다. 비워 두면 시스템 시간대를 사용합니다.',
    browser: {
      useRealProfile:
        '로컬 브라우징에 실제 로그인을 사용합니다. Hermes가 기본 브라우저 프로필(쿠키, 로그인, 환경설정)을 관리형 스냅샷으로 복사한 뒤 내장 Chromium으로 구동합니다 — 실제 프로필을 직접 열지 않으며, 실행할 때마다 스냅샷을 갱신합니다. 클라우드 브라우저 백엔드가 설정되어 있어도 요청 시 로컬 실제 프로필 세션을 열 수 있습니다. Chromium 계열(Chrome, Edge, Brave, Brave Origin, Chromium)만 지원하며, 기본 브라우저가 Chromium 계열이 아니면 명확한 오류 메시지와 함께 실패합니다. 기본은 비활성입니다.'
    },
    agent: {
      imageInputMode: '이미지 첨부를 모델에 전달하는 방식을 정합니다.',
      maxTurns: 'Hermes가 실행을 중단하기 전까지 허용하는 도구 호출 턴의 상한입니다.'
    },
    terminal: {
      cwd: '도구와 터미널 작업의 기본 프로젝트 폴더입니다.',
      persistentShell:
        'SSH 백엔드: 명령 사이에 export한 변수를 유지합니다. 끄면 각 명령이 로그인 환경에서 시작합니다. 작업 디렉터리는 항상 이어집니다.',
      envPassthrough: '도구 실행에 전달할 환경 변수입니다.',
      dockerImage: '실행 백엔드가 Docker일 때 사용할 컨테이너 이미지입니다.',
      singularityImage: '실행 백엔드가 Singularity일 때 사용할 이미지입니다.',
      modalImage: '실행 백엔드가 Modal일 때 사용할 이미지입니다.',
      daytonaImage: '실행 백엔드가 Daytona일 때 사용할 이미지입니다.'
    },
    codeExecution: {
      mode: '코드 실행을 현재 프로젝트로 얼마나 엄격히 제한할지 정합니다.'
    },
    fileReadMaxChars: '한 번의 파일 요청에서 Hermes가 읽을 수 있는 최대 문자 수입니다.',
    approvals: {
      mode: '명시적 승인이 필요한 명령을 Hermes가 처리하는 방식입니다.',
      timeout: '승인 요청이 시간 초과되기까지 기다리는 시간입니다.'
    },
    security: {
      redactSecrets: '가능한 경우 모델에 보이는 내용에서 탐지된 비밀 값을 가립니다.'
    },
    checkpoints: {
      enabled: '파일을 편집하기 전에 롤백용 스냅샷을 생성합니다.'
    },
    memory: {
      memoryEnabled: '이후 세션에 도움이 될 영구 기억을 저장합니다.',
      userProfileEnabled: '사용자 선호를 요약한 간결한 프로필을 유지합니다.'
    },
    context: {
      engine: '컨텍스트 한계에 가까워진 긴 대화를 관리하는 전략입니다.'
    },
    compression: {
      enabled: '대화가 길어지면 오래된 컨텍스트를 요약합니다.',
      codexGpt55Autoraise: '지원되는 ChatGPT Codex OAuth 모델에서 압축 임계값을 85%로 올립니다.'
    },
    auxiliary: {
      compression: {
        timeout: '호출당 보조 압축 모델을 기다리는 시간(초, 기본 120)입니다. 느린 로컬 모델에서는 올리세요.'
      }
    },
    voice: {
      autoTts: '어시스턴트 응답을 자동으로 음성 출력합니다.',
      voiceChatMode:
        'chained: 아래 공급자로 음성 인식 → Hermes → 음성 합성을 거칩니다. gpt-live: 전이중 OpenAI 음성 모델(gpt-live-1) 하나가 듣고 말하며 실제 요청은 모두 Hermes에 넘깁니다 — 선택한 모델이 전체 도구를 써서 답합니다. OpenAI API 키가 필요하며, 음성 계층은 분당 $0.05가 청구됩니다.',
      gptLive: {
        voice: 'GPT-Live 모드의 음성입니다. 사용자 지정 음성 ID도 받습니다.',
        instructions:
          '실시간 음성 페르소나에 더할 문장(어조, 속도, 언어)입니다. Hermes는 자체 시스템 프롬프트를 유지합니다.'
      }
    },
    tts: {
      xai: {
        voiceId: 'xAI 음성 ID(예: eve) 또는 사용자 지정 음성 ID입니다.',
        language: '발화 언어 코드(예: en, pt-BR) 또는 자동 감지를 뜻하는 "auto"입니다.',
        speed: '재생 속도입니다. 0.7 = 느리게, 1.0 = 보통, 1.5 = 빠르게.',
        autoSpeechTags: '합성 전에 LLM이 대본에 감정 표현 태그([laughing], [sighs])를 넣게 합니다.',
        optimizeStreamingLatency: '지연과 품질의 절충입니다. 0 = 최고 품질, 2 = 최저 지연.',
        sampleRate: '오디오 샘플레이트(Hz)입니다. 높을수록 품질이 좋고 파일이 큽니다.',
        bitRate: 'MP3 비트레이트(bps)입니다. 코덱이 mp3일 때만 적용됩니다.'
      },
      neutts: {
        device: 'NeuTTS의 로컬 추론 장치입니다.'
      }
    },
    stt: {
      enabled: '로컬 또는 공급자 기반 음성 인식을 활성화합니다.',
      echoTranscripts: '음성 메시지의 🎙️ 인식 원문을 대화에 다시 표시합니다.',
      streaming: '말하는 동안 텍스트를 표시합니다(OpenAI, xAI, ElevenLabs). 실패하면 녹음본으로 대체합니다.',
      elevenlabs: {
        languageCode: '선택 사항인 ISO-639-3 언어 코드입니다. 비워 두면 ElevenLabs가 자동 감지합니다.'
      }
    },
    updates: {
      nonInteractiveLocalChanges:
        'Hermes가 앱 안에서 스스로 업데이트할 때(터미널 확인 없음) 로컬 소스 수정을 보관(stash)할지 폐기할지 정합니다. 터미널 업데이트는 항상 물어봅니다.'
    }
  }),
  uninstallSection: {
    dangerZone: '위험 구역',
    confirmUninstall: '제거 확인',
    uninstallHermes: 'Hermes 제거',
    checkingInstalled: '설치된 항목을 확인하는 중…',
    managedBody: '이 설치는 시스템이 관리하므로 Hermes가 스스로 제거할 수 없습니다.',
    dataKept: path => `설정, 대화, 비밀 값은 ${path}에 있습니다. 앱을 제거해도 지워지지 않습니다.`,
    openAppsSettings: '앱 설정 열기',
    chooseHowMuch:
      '어디까지 제거할지 고르세요. 작업을 마치려면 앱이 종료되며, 설치 프로그램을 다시 열면 언제든 돌아올 수 있습니다.',
    confirmBody: what => `${what}을(를) 제거합니다. 되돌릴 수 없습니다.`,
    appLabel: '앱:',
    couldNotStart: '제거를 시작하지 못했습니다.',
    uninstalling: '제거하는 중…',
    yesUninstall: '예, 제거합니다',
    options: {
      gui: {
        title: '대화 GUI만 제거',
        description: '이 데스크톱 앱만 제거합니다. Hermes 에이전트와 설정, 대화는 그대로 남습니다.',
        consequence: '데스크톱 대화 GUI(이 앱과 그 데이터)'
      },
      lite: {
        title: 'GUI와 에이전트 제거, 데이터는 유지',
        description: '앱과 Hermes 에이전트를 제거하되 나중에 다시 설치할 수 있도록 설정, 대화, 비밀 값은 남깁니다.',
        consequence: '대화 GUI와 Hermes 에이전트(설정, 대화, 비밀 값은 유지)'
      },
      full: {
        title: '전부 제거',
        description: '앱, 에이전트, 그리고 설정·대화·예약 작업·비밀 값·로그 등 모든 사용자 데이터를 제거합니다.',
        consequence: '전부 — 대화 GUI, Hermes 에이전트, 그리고 모든 설정, 대화, 비밀 값, 로그'
      }
    }
  },
  computerUse: {
    accessibility: '손쉬운 사용',
    screenRecording: '화면 기록',
    driverHealth: '드라이버 상태'
  },
  about: {
    updates: '업데이트',
    channel: {
      title: '업데이트 채널',
      description:
        '안정 릴리스는 배포된 릴리스만 설치합니다. 모든 커밋은 변경이 들어오는 대로 main 브랜치를 따라갑니다.',
      stable: '안정 릴리스',
      main: '모든 커밋',
      stableConfirmTitle: '안정 릴리스로 전환할까요?',
      stableConfirmBody:
        'Hermes가 최신 배포 릴리스로 옮겨 가며, 이 릴리스는 지금 실행 중인 코드보다 오래되었을 수 있습니다. 더 새 코드가 쓴 데이터를 제대로 읽지 못할 수 있으니 먼저 백업하세요.',
      stableConfirm: '안정 릴리스로 전환',
      failed: '업데이트 채널을 변경하지 못했습니다',
      detailsLabel: '채널',
      branch: b => `브랜치: ${b}`,
      change: '변경',
      latestRelease: v => `최신 안정 릴리스(${v})를 쓰고 있습니다.`,
      rollbackTitle: v => `안정 릴리스 ${v}(으)로 되돌리기`,
      rollbackBody: v => `이 빌드는 안정 릴리스 ${v}보다 최신입니다. 설치하면 Hermes가 그 릴리스로 되돌아갑니다.`,
      heldBody: v =>
        `이 빌드는 안정 릴리스 ${v}보다 최신입니다. 세션이 이미 ${v}에서 열 수 없는 게이트웨이 런타임을 쓰고 있어, 더 새로운 안정 릴리스가 나올 때까지 Hermes는 이 빌드에 머뭅니다.`,
      rollbackAction: v => `${v}(으)로 롤백`,
      allChanges: '모든 변경 사항 보기'
    }
  },
  config: {
    minimizeToTrayTitle: '트레이로 최소화',
    minimizeToTrayDesc:
      '창을 최소화하거나 메인 창을 닫으면 시스템 트레이(macOS에서는 메뉴 막대)로 숨기고 Hermes를 계속 실행합니다. 종료하려면 트레이 메뉴의 Hermes 종료나 Cmd+Q를 사용하세요. 기본은 꺼짐이며 이 기기에만 적용됩니다.',
    minimizeToTrayUnavailable:
      '시스템 트레이를 사용할 수 없습니다. 창은 평소대로 최소화되고 닫힙니다. 껐다 켜서 재시도하세요.',
    none: '없음',
    noneParen: '(없음)',
    builtinOnly: '내장만',
    notSet: '미설정',
    commaSeparated: '쉼표로 구분된 값',
    searchPlaceholder: '검색…',
    noResults: '결과 없음',
    systemDefault: '시스템 기본값',
    loading: 'Hermes 설정을 불러오는 중...',
    emptyTitle: '설정할 항목 없음',
    emptyDesc: '이 섹션에는 조정할 수 있는 설정이 없습니다.',
    failedLoad: '설정을 불러오지 못했습니다',
    autosaveFailed: '자동 저장 실패',
    imported: '설정을 가져왔습니다',
    invalidJson: '잘못된 설정 JSON',
    toolsetsWipeConfirm:
      '사용 중인 도구 세트를 모두 해제할까요? 다시 켜기 전까지 메모리, 터미널, 웹 검색, 위임을 비롯한 대부분의 도구가 꺼집니다.',
    keepAwakeTitle: '컴퓨터 절전 방지',
    keepAwakeDesc:
      '이 머신이 잠자기로 들어가지 않게 합니다. "작업 중에만"은 턴이 진행되는 동안에만 깨어 있게 하므로, 노트북을 일주일 내내 깨워 두지 않고도 야간 실행이 유지됩니다. 화면은 어두워질 수 있습니다.',
    keepAwakeOff: '끔',
    keepAwakeWhileWorking: '작업 중에만',
    keepAwakeAlways: '항상',
    disableF12Title: 'F12 개발자 도구 비활성화',
    disableF12Desc: 'F12로 개발자 도구가 열리지 않게 합니다. Ctrl+Shift+I(Mac에서는 Cmd+Opt+I)는 그대로 동작합니다.',
    attachmentSizeTitle: '미리보기 / 이미지 최대 로드 크기',
    attachmentSizeDesc:
      '미리보기와 이미지 첨부를 위해 데스크톱이 불러올 로컬 파일의 최대 크기(MB)입니다. 기본값은 16입니다. 원격의 이미지가 아닌 첨부는 별도로 256MB 한도를 씁니다. 너무 크게 잡으면 파일 전체가 메모리에 올라가 앱이 멈추거나 종료될 수 있습니다.',
    attachmentSizeUnit: 'MB',
    attachmentSizeLabel: '미리보기 / 이미지 최대 로드 크기(메가바이트)',
    alwaysExternalLinksTitle: '링크를 항상 외부 브라우저로 열기',
    alwaysExternalLinksDesc:
      '클릭한 모든 링크를 앱 내 브라우저 대신 시스템 브라우저에서 엽니다. 마우스 오른쪽 버튼 메뉴의 "앱 내 브라우저에서 열기"는 그대로 동작합니다.',
    voiceShortcutHintTitle: '음성 녹음 단축키 안내',
    voiceShortcutHintDesc:
      '음성 녹음 단축키는 설정 → 키보드 단축키("음성 대화 시작 / 중지")에서 지정합니다. voice.record_key 설정값은 CLI와 TUI에만 적용됩니다.',
    showOptions: '옵션 보기',
    desktopReadAloudDesc:
      '완료된 답변을 데스크톱에서 소리 내어 읽습니다. 입력창의 버튼과 같은 스위치이며, 열려 있는 모든 창에 적용되고, 끄면 답변 읽기가 문장 도중에도 멈춥니다. 아래의 “응답 소리 내어 읽기”는 메시징과 CLI용입니다.',
    desktopReadAloudTitle: '이 앱에서 답변 소리 내어 읽기'
  },
  hudModifier: {
    title: '탭하여 HUD 불러오기',
    description:
      'Mac에서는 ⌘ + Option, Windows/Linux에서는 Ctrl + Alt를 눌렀다 떼면 어떤 앱에서든 HUD를 앞으로 불러옵니다. 기본은 꺼짐이며 이 기기에만 적용됩니다.',
    permission:
      '시스템 설정 → 개인정보 보호 및 보안 → 입력 모니터링에서 Hermes를 허용한 뒤 재시도하세요. 이 제스처는 키 입력을 기록하거나 화면을 캡처하지 않습니다.',
    unavailable:
      'HUD 제스처 헬퍼가 시작되지 못했거나 예기치 않게 멈췄습니다. 재시도하거나 Hermes를 재시작하세요. 기존 HUD 단축키는 Hermes 안에서 그대로 동작합니다.',
    missingHelper: '이 Hermes 설치본에는 HUD 제스처 헬퍼가 없습니다. Hermes를 업데이트하거나 재설치한 뒤 재시도하세요.',
    unsupportedSession:
      '이 데스크톱 세션은 전역 수정자 키 탭을 지원하지 않습니다. Linux에서는 X11이 필요하며 Wayland는 지원하지 않습니다.'
  },
  screenshot: {
    enabledTitle: '스크린샷 단축키',
    enabledDesc:
      '어떤 앱에서든 Command 키 두 개를 함께 누르면 가장 앞에 있는 창을 캡처해 현재 Hermes 초안에 첨부합니다. 자동으로 전송하지는 않습니다. 기본은 꺼짐이며 이 Mac에만 적용됩니다. 창 내용에 민감한 정보가 있을 수 있으니 보내기 전에 첨부 파일을 확인하세요.',
    statusTitle: '스크린샷 단축키 상태',
    checking: '스크린샷 단축키를 확인하는 중…',
    disabled: '스크린샷 단축키가 꺼져 있습니다.',
    starting: '단축키 리스너를 시작하는 중입니다. 아직 준비되지 않았습니다.',
    ready: '단축키가 준비되었습니다. 스크린샷은 전송 없이 현재 초안에 첨부됩니다.',
    inputPermission:
      '입력 모니터링 권한이 있어야 다른 앱이 활성화된 상태에서도 Hermes가 Command 키 두 개를 감지할 수 있습니다. 시스템 설정 → 개인정보 보호 및 보안 → 입력 모니터링에서 Hermes를 허용한 뒤 여기로 돌아와 재시도하세요.',
    screenPermission:
      '화면 기록 권한이 있어야 이 단축키를 쓸 때 Hermes가 가장 앞의 앱 창을 캡처할 수 있습니다. 시스템 설정 → 개인정보 보호 및 보안 → 화면 기록에서 Hermes를 허용한 뒤 여기로 돌아와 재시도하세요. macOS가 요청하면 Hermes를 재시작하세요.',
    openSettings: '시스템 설정 열기',
    retry: '재시도',
    unavailable: '스크린샷 단축키를 사용할 수 없습니다. 재시도하거나 꺼 두세요.',
    errorTitle: '스크린샷 단축키 오류',
    loadFailed: '단축키 상태를 읽지 못했습니다. 현재 설정을 확인하려면 재시도하세요.',
    saveFailed: '단축키 변경을 확인하지 못했습니다. 현재 설정을 확인하려면 재시도하세요.',
    permissionFailed: '시스템 설정을 열지 못했습니다. 개인정보 보호 및 보안을 직접 연 뒤 재시도하세요.',
    captureFailed: '가장 앞의 창을 캡처하지 못했습니다. 첨부되거나 전송된 것은 없습니다.',
    contextChanged: '캡처하는 동안 현재 초안이 바뀌었습니다. 스크린샷은 첨부되거나 전송되지 않았습니다.'
  },
  quickEntry: {
    enabledTitle: '빠른 입력',
    enabledDesc: '전역 단축키로 어디서든 작은 입력창을 불러 Hermes를 열지 않고 프롬프트를 보냅니다.',
    shortcutTitle: '빠른 입력 단축키',
    shortcutDesc: '수정자 키가 최소 하나 필요합니다. 예: CommandOrControl+Shift+Space.',
    active: '단축키가 활성화되어 있습니다.',
    takenBy: '다른 앱이 이미 이 단축키를 쓰고 있습니다 — 다른 것을 고르세요.',
    invalidShortcut: '올바른 단축키가 아닙니다. 수정자 키를 최소 하나 포함하세요.'
  },
  credentials: {
    pasteKey: '키 붙여넣기',
    pasteLabelKey: label => `${label} 키 붙여넣기`,
    optional: '선택',
    enterValueFirst: '값을 먼저 입력하세요.',
    couldNotSave: '자격 증명을 저장하지 못했습니다.',
    remove: '삭제',
    getKey: '키 발급받기',
    saving: '저장 중'
  },
  envActions: {
    actions: '동작',
    manageInKeys: 'API 키에서 관리',
    docs: '문서',
    hideValue: '값 숨기기',
    revealValue: '값 보기',
    replace: '교체',
    set: '설정',
    clear: '지우기'
  },
  search: {
    placeholder: '모든 설정 검색…',
    pill: '검색'
  },
  profileScope: {
    appliesTo: '적용 대상',
    editsProfile: profile => `이 페이지의 변경은 “${profile}” 프로필에 적용됩니다.`
  }
} satisfies NonNullable<TranslationOverrides['settings']>
