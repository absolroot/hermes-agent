import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react'
import { afterEach, describe, expect, it, vi } from 'vitest'

import type { HermesConfigRecord } from '@/hermes'
import { type I18nConfigClient, I18nProvider, registerAppLocale } from '@/i18n'
import { stubMenuDomApis, stubResizeObserver } from '@/test/jsdom'

import { LanguageSwitcher } from './language-switcher'

stubResizeObserver()
stubMenuDomApis()
describe('LanguageSwitcher', () => {
  afterEach(async () => {
    cleanup()
    // Radix restores focus on the next task, before the jsdom realm is disposed.
    const { promise, resolve } = Promise.withResolvers<void>()
    setTimeout(resolve, 0)
    await promise
    vi.restoreAllMocks()
  })

  it('selects bundled Korean and restores it from display.language after remount', async () => {
    const latestConfig: HermesConfigRecord = { display: { language: 'en', skin: 'slate' } }
    const saveConfig = vi.fn(async (patch: HermesConfigRecord) => {
      Object.assign(latestConfig, patch)
      return { ok: true }
    })

    const configClient: I18nConfigClient = {
      getConfig: vi.fn().mockResolvedValue(latestConfig),
      saveConfig
    }

    const app = (
      <I18nProvider configClient={configClient}>
        <LanguageSwitcher />
      </I18nProvider>
    )
    const { container, unmount } = render(app)
    const root = container.ownerDocument.documentElement

    await waitFor(() => {
      expect(screen.getByRole('button', { name: 'Switch language' }).hasAttribute('disabled')).toBe(false)
    })

    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }))
    fireEvent.click(screen.getByRole('option', { name: /한국어/ }))

    await waitFor(() => expect(saveConfig).toHaveBeenCalledTimes(1))
    expect(saveConfig).toHaveBeenCalledWith({ display: { language: 'ko', skin: 'slate' } })
    await waitFor(() => expect(root.lang).toBe('ko'))
    unmount()
    root.lang = 'en'
    render(app)
    await waitFor(() => expect(root.lang).toBe('ko'))
  })

  it('lists a registered language by endonym, renders its pack, and writes its id to display.language', async () => {
    const dispose = registerAppLocale(
      'pl',
      { endonym: 'Polski', translations: { language: { switchTo: 'Zmień język' } } },
      'plugin:hermes-lang-pl'
    )

    const saveConfig = vi.fn().mockResolvedValue({ ok: true })
    const latestConfig: HermesConfigRecord = { display: { language: 'en' } }

    const configClient: I18nConfigClient = {
      getConfig: vi.fn().mockResolvedValue(latestConfig),
      saveConfig
    }

    try {
      render(
        <I18nProvider configClient={configClient}>
          <LanguageSwitcher />
        </I18nProvider>
      )

      await waitFor(() => {
        expect(screen.getByRole('button', { name: 'Switch language' }).hasAttribute('disabled')).toBe(false)
      })

      fireEvent.click(screen.getByRole('button', { name: 'Switch language' }))

      // Endonym only — no flag, and the option list is bundled ∪ registered.
      const options = screen.getAllByRole('option').map(option => option.textContent)
      expect(options.some(text => text?.includes('Polski'))).toBe(true)
      expect(options.some(text => text?.includes('English'))).toBe(true)

      fireEvent.click(screen.getByRole('option', { name: /Polski/ }))

      await waitFor(() => expect(saveConfig).toHaveBeenCalledTimes(1))
      expect(saveConfig).toHaveBeenCalledWith({ display: { language: 'pl' } })
      // The pack's strings paint: the trigger now carries the Polish label.
      await waitFor(() => expect(screen.getByRole('button', { name: 'Zmień język' })).toBeTruthy())
      expect(screen.getByRole('button', { name: 'Zmień język' }).textContent).toContain('Polski')
    } finally {
      dispose()
    }
  })

  it('re-lists when a language pack lands after first paint', async () => {
    render(
      <I18nProvider configClient={null}>
        <LanguageSwitcher />
      </I18nProvider>
    )

    fireEvent.click(screen.getByRole('button', { name: 'Switch language' }))
    expect(screen.queryByRole('option', { name: /Українська/ })).toBeNull()

    const dispose = registerAppLocale('uk', { endonym: 'Українська' }, 'backend')

    try {
      await waitFor(() => expect(screen.getByRole('option', { name: /Українська/ })).toBeTruthy())
    } finally {
      dispose()
    }
  })
})
