import { isBundledLocale, useI18n } from '@/i18n'
import type { BundledLocale } from '@/i18n/types'

import { ar, ja, ru, zh, zhHant } from './connections-copy-intl'
import { de, es, fr } from './connections-copy-latin'
import type { ToolFacet } from './filter-logic'
import type { ConnectionCategoryId, ConnectionSubgroupId } from './taxonomy'

export type ConnectionBadge = ToolFacet | 'off'

/**
 * The redesigned Connections surface's own words (Figma `1511:10722`).
 *
 * Nothing here reuses the classic connector vocabulary: the page speaks about
 * apps, tools, connections and accounts, never about the old surface's terms.
 */
export interface ConnectionsCopy {
  badges: Record<ConnectionBadge, string>
  bulk: {
    someOn: string
    turnAllOff: string
    turnAllOn: string
    undo: string
  }
  card: {
    add: string
    connect: string
    connected: string
    disconnect: string
    manage: string
    menu: string
    notConnected: string
    reconnect: string
    refreshTools: string
    remove: string
    rename: string
    toolsOff: (count: number) => string
    toolsOn: (count: number) => string
    toolsSomeOn: (on: number, total: number) => string
    waiting: string
  }
  categories: Record<ConnectionCategoryId, { name: string; subtitle: string }>
  disconnect: {
    body: (name: string) => string
    cancel: string
    confirm: string
    title: (name: string) => string
  }
  errors: {
    connectBody: string
    connectTitle: (name: string) => string
    dismiss: string
    loadBody: string
    loadTitle: string
    tryAgain: string
  }
  facetTooltips: Record<ToolFacet, string>
  filters: {
    activeFilters: (count: number) => string
    addMcpServer: string
    all: string
    allCategories: string
    apply: string
    backToConnections: string
    button: string
    categories: string
    categoryChipLabel: string
    chooseOne: string
    clear: string
    close: string
    findCategory: string
    noResultsBody: string
    noResultsQuery: (query: string) => string
    noResultsTitle: string
    resultCount: (count: number) => string
    searchCategory: (name: string) => string
    selectedCount: (count: number) => string
    showConnections: (count: number) => string
    status: string
    statusAny: string
    statusChipLabel: string
    statusConnected: string
    statusNotConnected: string
    title: string
  }
  page: { appsTab: string; subtitle: string; title: string }
  removeAccount: {
    body: (name: string) => string
    cancel: string
    confirm: string
    title: string
  }
  search: { clear: string; placeholder: string }
  sections: {
    connected: string
    other: string
    seeAll: (count: number) => string
    shownAbove: string
    suggested: string
  }
  sheet: {
    account: string
    accounts: string
    addAnAccount: string
    addAnotherAccount: string
    availableLocalSubtitle: string
    availableLocalTitle: string
    availableSubtitle: string
    availableToAgents: string
    cancelConnection: string
    changeAfterConnect: string
    close: string
    connected: string
    connectedOn: (date: string) => string
    disconnectFailed: (app: string) => string
    facetDescriptions: Record<ToolFacet, string>
    finishSignIn: string
    finishSignInBody: (app: string) => string
    notConnected: string
    permissionsTooltip: (app: string) => string
    previewAll: (count: number) => string
    removeAccountBody: (app: string) => string
    removeAccountTitle: (alias: string) => string
    removeFailed: (alias: string) => string
    removedSuccess: (alias: string) => string
    renamePlaceholder: string
    reopenSignIn: string
    reviewAll: (count: number) => string
    reviewTools: string
    signInBody: (app: string) => string
    signInWith: (app: string) => string
    startsOff: string
    startsOn: string
    toolPermissions: string
    tools: string
    toolsCount: (count: number) => string
    waiting: string
    waitingFor: (app: string) => string
  }
  subgroups: Record<ConnectionSubgroupId, string>
  toast: {
    connected: (name: string) => string
    disconnected: (name: string) => string
    removed: (name: string) => string
    renamed: (name: string) => string
    toolsOff: (count: number) => string
    toolsOn: (count: number) => string
  }
  toolFilters: {
    all: string
    apply: string
    areas: string
    behavior: string
    clear: string
    close: string
    status: string
    title: string
    uncategorised: string
  }
  tools: {
    allAreas: string
    areaChipLabel: string
    emptyBody: string
    emptyTitle: string
    errorBody: string
    errorTitle: string
    filter: string
    findArea: string
    loading: string
    lockedByOrg: string
    noResultsBody: string
    noResultsTitle: string
    off: string
    on: string
    pageSummary: (on: number, total: number, app: string) => string
    pageTitle: (app: string) => string
    permissionChipLabel: string
    searchAppTools: (app: string) => string
    searchPlaceholder: string
    showTools: (count: number) => string
    subtitle: (name: string) => string
    summary: (on: number, total: number) => string
    title: string
    toolNamePrefix: string
    whatItDoes: string
    whatItDoesHint: string
  }
}

export const en: ConnectionsCopy = {
  badges: { destructive: 'Destructive', off: 'Off', read: 'Read', write: 'Write' },
  bulk: {
    someOn: 'Some on',
    turnAllOff: 'Turn all off',
    turnAllOn: 'Turn all on',
    undo: 'Undo'
  },
  card: {
    add: 'Add',
    connect: 'Connect',
    connected: 'Connected',
    disconnect: 'Disconnect',
    manage: 'Manage',
    menu: 'More options',
    notConnected: 'Not connected',
    reconnect: 'Reconnect',
    refreshTools: 'Refresh tool list',
    remove: 'Remove',
    rename: 'Rename',
    toolsOff: count => `${count} ${count === 1 ? 'tool' : 'tools'} off`,
    toolsOn: count => `${count} ${count === 1 ? 'tool' : 'tools'} on`,
    toolsSomeOn: (on, total) => `${on} of ${total} tools on`,
    waiting: 'Waiting for sign-in'
  },
  categories: {
    'customers-growth': {
      name: 'Customers & growth',
      subtitle: 'Marketing, sales and support.'
    },
    'data-analytics': {
      name: 'Data & analytics',
      subtitle: 'Understand your product and your data.'
    },
    'design-content': {
      name: 'Design & content',
      subtitle: 'Create, design and publish.'
    },
    engineering: {
      name: 'Engineering',
      subtitle: 'Build, host and monitor.'
    },
    money: {
      name: 'Money',
      subtitle: 'Payments, banking and investments.'
    },
    reference: {
      name: 'Reference',
      subtitle: 'Look things up without leaving the chat.'
    },
    'travel-fitness': {
      name: 'Travel & fitness',
      subtitle: 'Plan trips and track your training.'
    },
    'work-productivity': {
      name: 'Work & productivity',
      subtitle: 'Docs, projects, meetings and the apps your team lives in.'
    }
  },
  disconnect: {
    body: name => `Every agent loses access to ${name}. You can connect again anytime.`,
    cancel: 'Cancel',
    confirm: 'Disconnect',
    title: name => `Disconnect ${name}?`
  },
  errors: {
    connectBody: 'Check that you finished signing in, then try again.',
    connectTitle: name => `Could not connect ${name}`,
    dismiss: 'Dismiss',
    loadBody: 'Your apps could not be checked. Anything loaded before is still here.',
    loadTitle: 'Connections could not load',
    tryAgain: 'Try again'
  },
  facetTooltips: {
    destructive: 'Destructive: can delete data or undo work.',
    read: 'Read: can look at your data but cannot change it.',
    write: 'Write: can create and change data.'
  },
  filters: {
    activeFilters: count => `${count} ${count === 1 ? 'filter' : 'filters'}`,
    addMcpServer: 'Add MCP server',
    all: 'All',
    allCategories: 'All categories',
    apply: 'Show results',
    backToConnections: 'Connections',
    button: 'Filters',
    categories: 'Categories',
    categoryChipLabel: 'Category',
    chooseOne: 'Choose one',
    clear: 'Clear all',
    close: 'Close',
    findCategory: 'Find a category',
    noResultsBody: 'Nothing matches these filters. Clear them to see every app.',
    noResultsQuery: query => `Nothing matches “${query}”. Try another search or clear your filters.`,
    noResultsTitle: 'No connections match',
    resultCount: count => `${count} ${count === 1 ? 'connection' : 'connections'}`,
    searchCategory: name => `Search ${name}`,
    selectedCount: count => `${count} selected`,
    showConnections: count => `Show ${count} connections`,
    status: 'Status',
    statusAny: 'All',
    statusChipLabel: 'Status',
    statusConnected: 'Connected',
    statusNotConnected: 'Not connected',
    title: 'Filters'
  },
  page: {
    appsTab: 'Apps',
    subtitle:
      'Connect the apps you already use. Connections follow your account; choose which agents use each one in Agent settings.',
    title: 'Connections'
  },
  removeAccount: {
    body: name => `${name} will be removed from this connection. The app stays connected with your other accounts.`,
    cancel: 'Cancel',
    confirm: 'Remove',
    title: 'Remove this account?'
  },
  search: { clear: 'Clear search', placeholder: 'Search for apps and keywords' },
  sections: {
    connected: 'Connected',
    other: 'Other apps',
    seeAll: count => `See all ${count}`,
    shownAbove: 'Already listed above',
    suggested: 'Suggested for you'
  },
  sheet: {
    account: 'Account',
    accounts: 'Accounts',
    addAnAccount: '+ Add an account',
    addAnotherAccount: '+ Add another account',
    availableLocalSubtitle: "When off, this agent stops seeing the server's tools. It stays installed and configured.",
    availableLocalTitle: 'Available to this agent',
    availableSubtitle:
      "When off, agents signed into this account stop seeing the app's tools. The account stays connected.",
    availableToAgents: 'Available to agents',
    cancelConnection: 'Cancel connection',
    changeAfterConnect: 'You can change these after you connect.',
    close: 'Close',
    connected: 'Connected',
    connectedOn: date => `Connected ${date}`,
    disconnectFailed: app => `Couldn’t disconnect ${app}. Check your connection and `,
    facetDescriptions: {
      destructive: 'Permanent deletion',
      read: 'View only',
      write: 'Create and edit'
    },
    finishSignIn: 'Finish signing in',
    finishSignInBody: app => `Approve access on the ${app} page in your browser, then come back here.`,
    notConnected: 'Not connected',
    permissionsTooltip: app =>
      `${app} decides whether each tool is Read, Write, or Destructive. You choose which ones are on.`,
    previewAll: count => `Preview all ${count}`,
    removeAccountBody: app => `Agents can no longer use this ${app} account. Other accounts stay connected.`,
    removeAccountTitle: alias => `Remove “${alias}”?`,
    removeFailed: alias => `Couldn’t remove “${alias}”. Check your connection and `,
    removedSuccess: alias => `Removed “${alias}” successfully`,
    renamePlaceholder: 'Account name',
    reopenSignIn: 'Reopen sign-in page',
    reviewAll: count => `Review all ${count}`,
    reviewTools: 'Review all tools',
    signInBody: app => `Opens ${app} in your browser. Hermes never sees your password.`,
    signInWith: app => `Sign in with ${app}`,
    startsOff: 'Starts off',
    startsOn: 'Starts on',
    toolPermissions: 'Tool permissions',
    tools: 'Tools',
    toolsCount: count => `${count} tools`,
    waiting: 'Waiting for sign-in',
    waitingFor: app => `Waiting for ${app}…`
  },
  subgroups: {
    'ai-media-presentations': 'AI, media & presentations',
    'automation-ai-apis': 'Automation, AI & APIs',
    'bi-search-warehouses': 'BI, search & warehouses',
    'code-review-ci': 'Code review & CI',
    communication: 'Communication',
    'customer-support': 'Customer support',
    'design-whiteboards': 'Design & whiteboards',
    'docs-files': 'Docs & files',
    'docs-knowledge': 'Docs & knowledge',
    'hiring-people': 'Hiring & people',
    'hosting-databases': 'Hosting & databases',
    'marketing-seo': 'Marketing & SEO',
    'meetings-scheduling': 'Meetings & scheduling',
    'monitoring-incidents': 'Monitoring & incidents',
    'outdoors-fitness': 'Outdoors & fitness',
    'payments-commerce': 'Payments & commerce',
    'product-analytics': 'Product analytics',
    'projects-tasks': 'Projects & tasks',
    'sales-crm': 'Sales & CRM',
    'spend-investing-crypto': 'Spending, investing & crypto',
    travel: 'Travel',
    'websites-assets': 'Websites & assets'
  },
  toast: {
    connected: name => `${name} is connected.`,
    disconnected: name => `${name} is disconnected.`,
    removed: name => `${name} was removed.`,
    renamed: name => `Renamed to ${name}.`,
    toolsOff: count => `${count} ${count === 1 ? 'tool' : 'tools'} turned off.`,
    toolsOn: count => `${count} ${count === 1 ? 'tool' : 'tools'} turned on.`
  },
  toolFilters: {
    all: 'All',
    apply: 'Show results',
    areas: 'Areas',
    behavior: 'Behavior',
    clear: 'Clear all',
    close: 'Close',
    status: 'Status',
    title: 'Filter tools',
    uncategorised: 'Uncategorised'
  },
  tools: {
    allAreas: 'All areas',
    areaChipLabel: 'Area',
    emptyBody: 'This app has not shared any tools.',
    emptyTitle: 'No tools yet',
    errorBody: 'The tool list could not be read. Try again.',
    errorTitle: 'Tools could not load',
    filter: 'Filters',
    findArea: 'Find an area',
    loading: 'Loading tools',
    lockedByOrg: 'Turned off by your organisation',
    noResultsBody: 'Nothing matches this search or these filters.',
    noResultsTitle: 'No tools match',
    off: 'Off',
    on: 'On',
    pageSummary: (on, total, app) => `${on} of ${total} tools on. Changes apply to every agent that uses ${app}.`,
    pageTitle: app => `${app} Tools`,
    permissionChipLabel: 'Permission',
    searchAppTools: app => `Search ${app} tools`,
    searchPlaceholder: 'Search tools',
    showTools: count => `Show ${count} tools`,
    subtitle: name => `Choose what ${name} can do.`,
    summary: (on, total) => `${on} of ${total} on`,
    title: 'All tools',
    toolNamePrefix: 'Tool name:',
    whatItDoes: 'What it does',
    whatItDoesHint: 'Choose one or more. All clears other choices.'
  }
}

const COPY: Record<BundledLocale, ConnectionsCopy> = {
  ar,
  de,
  en,
  es,
  fr,
  ja,
  ru,
  zh,
  'zh-hant': zhHant,
  ko: {
    badges: { destructive: '파괴적', off: '꺼짐', read: '읽기', write: '쓰기' },
    bulk: {
      someOn: '일부 켜짐',
      turnAllOff: '모두 끄기',
      turnAllOn: '모두 켜기',
      undo: '실행 취소'
    },
    card: {
      add: '추가',
      connect: '연결',
      connected: '연결됨',
      disconnect: '연결 해제',
      manage: '관리',
      menu: '추가 옵션',
      notConnected: '연결되지 않음',
      reconnect: '재연결',
      refreshTools: '도구 목록 새로고침',
      remove: '삭제',
      rename: '이름 변경',
      toolsOff: count => `${count} ${count === 1 ? 'tool' : 'tools'} 꺼짐`,
      toolsOn: count => `${count} ${count === 1 ? 'tool' : 'tools'} 켜짐`,
      toolsSomeOn: (on, total) => `${on} 중 ${total} 개의 도구가 켜짐`,
      waiting: '로그인 대기 중'
    },
    categories: {
      'customers-growth': {
        name: '고객 및 성장',
        subtitle: '마케팅, 영업 및 지원.'
      },
      'data-analytics': {
        name: '데이터 및 분석',
        subtitle: '제품과 데이터를 이해합니다.'
      },
      'design-content': {
        name: '디자인 및 콘텐츠',
        subtitle: '만들고, 디자인하며, 게시합니다.'
      },
      engineering: {
        name: '엔지니어링',
        subtitle: '빌드, 호스팅 및 모니터링.'
      },
      money: {
        name: '금융',
        subtitle: '결제, 은행 및 투자.'
      },
      reference: {
        name: '참조',
        subtitle: '채팅을 떠날 필요 없이 정보를 검색하세요.'
      },
      'travel-fitness': {
        name: '여행 및 피트니스',
        subtitle: '여행을 계획하고 운동 훈련을 추적하세요.'
      },
      'work-productivity': {
        name: '업무 및 생산성',
        subtitle: '문서, 프로젝트, 회의 및 팀이 사용하는 앱.'
      }
    },
    disconnect: {
      body: name => `모든 에이전트에서 ${name}에 접근할 수 없게 됩니다. 언제든지 다시 연결할 수 있습니다.`,
      cancel: '취소',
      confirm: '연결 해제',
      title: name => `${name} 연결을 해제할까요?`
    },
    errors: {
      connectBody: '로그인이 완료되었는지 확인한 후 다시 시도하세요.',
      connectTitle: name => `${name}에 연결할 수 없습니다.`,
      dismiss: '닫기',
      loadBody: '앱을 확인하지 못했습니다. 이전에 로드된 항목은 그대로 유지됩니다.',
      loadTitle: '연결을 로드할 수 없습니다.',
      tryAgain: '재시도'
    },
    facetTooltips: {
      destructive: '위험: 데이터를 삭제하거나 작업을 되돌릴 수 있습니다.',
      read: '읽기: 데이터를 볼 수는 있지만 변경할 수는 없습니다.',
      write: '쓰기: 데이터를 생성하고 변경할 수 있습니다.'
    },
    filters: {
      activeFilters: count => `${count} ${count === 1 ? 'filter' : 'filters'}`,
      addMcpServer: 'MCP 서버 추가',
      all: '전체',
      allCategories: '모든 카테고리',
      apply: '결과 보기',
      backToConnections: '연결',
      button: '필터',
      categories: '카테고리',
      categoryChipLabel: '카테고리',
      chooseOne: '하나 선택',
      clear: '모두 지우기',
      close: '닫기',
      findCategory: '카테고리 찾기',
      noResultsBody: '이 필터에 일치하는 항목이 없습니다. 필터를 지우면 모든 앱이 표시됩니다.',
      noResultsQuery: query => `“${query}”에 일치하는 항목이 없습니다. 다른 검색어를 사용하거나 필터를 지우세요.`,
      noResultsTitle: '일치하는 연결이 없습니다.',
      resultCount: count => `${count} ${count === 1 ? 'connection' : 'connections'}`,
      searchCategory: name => `${name} 검색`,
      selectedCount: count => `${count}개 선택됨`,
      showConnections: count => `${count}개 연결 보기`,
      status: '상태',
      statusAny: '전체',
      statusChipLabel: '상태',
      statusConnected: '연결됨',
      statusNotConnected: '연결되지 않음',
      title: '필터'
    },
    page: {
      appsTab: '앱',
      subtitle:
        '이미 사용하는 앱 연결하세요. 연결은 계정과 함께 유지되며, 에이전트 설정에서 각 에이전트가 사용할 연결을 선택할 수 있습니다.',
      title: '연결'
    },
    removeAccount: {
      body: name => `${name}는 이 연결에서 제거됩니다. 앱은 다른 계정으로 연결된 상태로 유지됩니다.`,
      cancel: '취소',
      confirm: '삭제',
      title: '이 계정을 제거하시겠습니까?'
    },
    search: { clear: '검색어 지우기', placeholder: '앱과 키워드 검색' },
    sections: {
      connected: '연결됨',
      other: '다른 앱',
      seeAll: count => `전체 보기 ${count}`,
      shownAbove: '위에서 이미 나열됨',
      suggested: '추천됨'
    },
    sheet: {
      account: '계정',
      accounts: '계정',
      addAnAccount: '+ 계정 추가',
      addAnotherAccount: '+ 다른 계정 추가',
      availableLocalSubtitle: '끄면 이 에이전트는 서버의 도구를 더 이상 보지 못합니다. 설치 및 설정은 유지됩니다.',
      availableLocalTitle: '이 에이전트에 사용 가능',
      availableSubtitle:
        '끄면 해당 계정에 로그인한 에이전트들은 앱의 도구를 더 이상 보지 못합니다. 계정은 연결된 상태로 유지됩니다.',
      availableToAgents: '에이전트에게 사용 가능',
      cancelConnection: '연결 해제',
      changeAfterConnect: '연결한 후에도 이 설정을 변경할 수 있습니다.',
      close: '닫기',
      connected: '연결됨',
      connectedOn: date => `연결됨 ${date}`,
      disconnectFailed: app => `${app} 연결을 해제하지 못했습니다. 연결 상태를 확인하고 `,
      facetDescriptions: {
        destructive: '영구 삭제',
        read: '읽기 전용',
        write: '작성 및 편집'
      },
      finishSignIn: '로그인 마무리',
      finishSignInBody: app => `브라우저의 ${app} 페이지에서 접근 권한을 승인한 후 다시 돌아오세요.`,
      notConnected: '연결되지 않음',
      permissionsTooltip: app =>
        `${app}에서 도구별 동작을 읽기, 쓰기, 삭제 등으로 분류합니다. 사용할 도구를 선택하세요.`,
      previewAll: count => `전체 ${count} 미리보기`,
      removeAccountBody: app =>
        `이 ${app} 계정은 에이전트가 더 이상 사용할 수 없습니다. 다른 계정은 연결된 상태로 유지됩니다.`,
      removeAccountTitle: alias => `“${alias}”를 제거하시겠습니까?`,
      removeFailed: alias => `“${alias}” 제거에 실패했습니다. 연결 상태를 확인하고 `,
      removedSuccess: alias => `“${alias}”를 성공적으로 제거했습니다`,
      renamePlaceholder: '계정 이름',
      reopenSignIn: '로그인 페이지 다시 열기',
      reviewAll: count => `전체 ${count} 검토`,
      reviewTools: '전체 도구 검토',
      signInBody: app => `브라우저에서 ${app}을 엽니다. Hermes는 절대 비밀번호를 보지 않습니다.`,
      signInWith: app => `${app}로 로그인`,
      startsOff: '시작 시',
      startsOn: '시작 후',
      toolPermissions: '도구 권한',
      tools: '도구',
      toolsCount: count => `${count}개의 도구`,
      waiting: '로그인 대기 중',
      waitingFor: app => `${app}를 기다리는 중…`
    },
    subgroups: {
      'ai-media-presentations': 'AI, 미디어 및 프레젠테이션',
      'automation-ai-apis': '자동화, AI 및 API',
      'bi-search-warehouses': 'BI, 검색 및 창고',
      'code-review-ci': '코드 검토 및 CI',
      communication: '통신',
      'customer-support': '고객 지원',
      'design-whiteboards': '디자인 및 화이트보드',
      'docs-files': '문서 및 파일',
      'docs-knowledge': '문서 및 지식',
      'hiring-people': '채용 및 인사',
      'hosting-databases': '호스팅 및 데이터베이스',
      'marketing-seo': '마케팅 및 SEO',
      'meetings-scheduling': '회의 및 일정',
      'monitoring-incidents': '모니터링 및 사고',
      'outdoors-fitness': '야외 및 피트니스',
      'payments-commerce': '결제 및 커머스',
      'product-analytics': '제품 분석',
      'projects-tasks': '프로젝트 및 작업',
      'sales-crm': '판매 및 CRM',
      'spend-investing-crypto': '지출, 투자 및 암호화폐',
      travel: '여행',
      'websites-assets': '웹사이트 및 자산'
    },
    toast: {
      connected: name => `${name}이 연결되었습니다.`,
      disconnected: name => `${name} 연결을 해제했습니다.`,
      removed: name => `${name}이(가) 제거되었습니다.`,
      renamed: name => `${name}로(로) 이름이 변경되었습니다.`,
      toolsOff: count => `${count} ${count === 1 ? 'tool' : 'tools'}이(가) 꺼졌습니다.`,
      toolsOn: count => `${count} ${count === 1 ? 'tool' : 'tools'}이(가) 켜졌습니다.`
    },
    toolFilters: {
      all: '전체',
      apply: '결과 보기',
      areas: '영역',
      behavior: '동작',
      clear: '모두 지우기',
      close: '닫기',
      status: '상태',
      title: '도구 필터',
      uncategorised: '분류 없음'
    },
    tools: {
      allAreas: '모든 영역',
      areaChipLabel: '적용 범위',
      emptyBody: '이 앱은 아직 공유할 도구를 제공하지 않았습니다.',
      emptyTitle: '아직 도구가 없습니다',
      errorBody: '도구 목록을 읽을 수 없습니다. 다시 시도해 주세요.',
      errorTitle: '도구를 로드할 수 없습니다',
      filter: '필터',
      findArea: '영역을 검색하세요',
      loading: '도구를 로드 중입니다',
      lockedByOrg: '조직에서 꺼졌습니다',
      noResultsBody: '이 검색이나 필터와 일치하는 항목이 없습니다.',
      noResultsTitle: '일치하는 도구가 없습니다',
      off: '꺼짐',
      on: '켜짐',
      pageSummary: (on, total, app) =>
        `켜진 도구 ${on} 중 ${total}개. 변경 사항은 ${app}를 사용하는 모든 에이전트에 적용됩니다.`,
      pageTitle: app => `${app}개의 도구`,
      permissionChipLabel: '권한',
      searchAppTools: app => `${app}개의 도구를 검색하세요`,
      searchPlaceholder: '도구 검색',
      showTools: count => `${count}개의 도구를 표시`,
      subtitle: name => `${name}이(가) 할 수 있는 작업을 선택하세요.`,
      summary: (on, total) => `${on} 중 ${total}`,
      title: '모든 도구',
      toolNamePrefix: '도구 이름:',
      whatItDoes: '작업 내용',
      whatItDoesHint: '하나 이상 선택하세요. 모두 선택하면 다른 선택이 초기화됩니다.'
    }
  }
}

/** Figma names the locale `zhHant`; the i18n catalog spells it `zh-hant`. */
function bundledLocaleOf(locale: string): BundledLocale {
  const normalized = locale.toLowerCase()

  if (isBundledLocale(normalized)) {
    return normalized
  }

  return normalized === 'zhhant' || normalized === 'zh_hant' ? 'zh-hant' : 'en'
}

export function connectionsCopy(locale: string): ConnectionsCopy {
  return COPY[bundledLocaleOf(locale)]
}

export function useConnectionsCopy(): ConnectionsCopy {
  return connectionsCopy(useI18n().locale)
}
