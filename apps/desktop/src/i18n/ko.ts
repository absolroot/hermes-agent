import { mergeTranslations } from '@hermes/shared/i18n'

import { defineLocale, type TranslationOverrides } from './define-locale'
import { koCurrent } from './ko-current'
import { koApplication } from './ko/application'
import { koChat } from './ko/chat'
import { koConnections } from './ko/connections'
import { koProviders } from './ko/providers'
import { koSettings } from './ko/settings'
import { koStartup } from './ko/startup'
import { koWorkspace } from './ko/workspace'
import { simplifiedAgentsCopy } from './simplified-agents'

const koBase = {
  ...koStartup,
  ...koConnections,
  ...koChat,
  ...koWorkspace,
  ...koApplication,
  simplifiedAgents: simplifiedAgentsCopy.ko,
  settings: { ...koSettings, ...koProviders }
} satisfies TranslationOverrides

export const koOverrides = mergeTranslations<TranslationOverrides>(koBase, koCurrent)

export const ko = defineLocale(koOverrides)
