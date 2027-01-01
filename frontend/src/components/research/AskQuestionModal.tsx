import { useEffect, useRef, useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { ArrowUp, Check, ChevronDown, CircleHelp, LoaderCircle, Plus, Search, Sparkles, X } from 'lucide-react'
import { api } from '../../api/client'
import { useApiMutation, useProviders, useRouting } from '../../api/hooks'
import type { ProviderId, ProviderStatus } from '../../api/types'
import { cx } from '../../lib/cx'
import { PRIORITY_META, providerLabel } from '../../lib/providers'
import { useUI } from '../../lib/ui'
import { Modal } from '../ui/Modal'
import { markOnboardingStep } from '../../lib/onboarding'
import { ProviderDot } from '../ui/ProviderChip'

const EXAMPLES = [
  'Does FlashAttention-2 speed up prefill for 8k-token prompts?',
  'Is grouped-query attention worth retrofitting into a 7B model?',
  'Can AWQ 4-bit weights keep quality for a 13B chat model?',
]

const STATUS_SHORT: Record<ProviderStatus, string> = {
  connected: 'Connected',
  untested: 'Key saved',
  error: 'Key failed',
  not_configured: 'No key yet',
}

export function AskQuestionModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const [question, setQuestion] = useState('')
  const [context, setContext] = useState('')
  const [override, setOverride] = useState<ProviderId | null>(null)
  const [showContext, setShowContext] = useState(false)
  const [showGuide, setShowGuide] = useState(false)
  const [showStrip, setShowStrip] = useState(true)
  const [popup, setPopup] = useState<'providers' | 'examples' | null>(null)
  const [filter, setFilter] = useState('')
  const questionField = useRef<HTMLTextAreaElement>(null)
  const contextField = useRef<HTMLTextAreaElement>(null)
  const trigger = useRef<HTMLButtonElement | null>(null)
  const options = useRef<HTMLDivElement>(null)
  const [error, setError] = useState<string | null>(null)
  const navigate = useNavigate()
  const { toast } = useUI()
  const providers = useProviders()
  const routing = useRouting()
  const ask = useApiMutation((body: { question: string; context?: string; provider: ProviderId | null }) => api.ask(body))

  useEffect(() => {
    setError(null)
    setPopup(null)
    setShowGuide(false)
    setShowStrip(true)
  }, [open])


  useEffect(() => {
    if (!popup || !open) return
    options.current?.querySelector<HTMLElement>('input, button')?.focus()
    const outside = (event: PointerEvent) => {
      if (!options.current?.contains(event.target as Node) && !trigger.current?.contains(event.target as Node)) setPopup(null)
    }
    document.addEventListener('pointerdown', outside)
    return () => document.removeEventListener('pointerdown', outside)
  }, [open, popup])

  const allowOverride = routing.data?.allowOverride !== false
  const provider = allowOverride ? override : null
  const selected = providers.data?.find(p => p.id === provider)
  const choices = providers.data?.filter(p =>
    [p.short, p.name, p.model].join(' ').toLowerCase().includes(filter.trim().toLowerCase()))
  const policy = routing.data ? PRIORITY_META[routing.data.priority].label : 'Workspace policy'

  const toggleMenu = (target: HTMLButtonElement, menu: 'providers' | 'examples') => {
    trigger.current = target
    setFilter('')
    setPopup(popup === menu ? null : menu)
  }

  const closeMenu = () => {
    setPopup(null)
    trigger.current?.focus()
  }

  const submit = (event: FormEvent) => {
    event.preventDefault()
    if (ask.isPending) return
    const text = question.trim()
    if (text.length < 8) {
      questionField.current?.focus()
      setError('Write the question as a full sentence (at least 8 characters).')
      return
    }
    ask.mutate(
      { question: text, context: context.trim() || undefined, provider },
      {
        onSuccess: (created) => {
          markOnboardingStep('ask')
          onClose()
          setQuestion('')
          setContext('')
          setOverride(null)
          setShowContext(false)
          toast('Research started', { description: 'The agent is searching arXiv for papers.' })
          navigate(`/research/${created.id}`)
        },
        onError: (err) => setError(err.message),
      },
    )
  }


  return (
    <Modal open={open} onClose={onClose} size="lg" title="Ask a research question">
      <form
        id="ask-form"
        className="ask-composer"
        onSubmit={submit}
        onKeyDown={event => {
          if (event.key === 'Escape' && popup) {
            event.preventDefault()
            event.stopPropagation()
            closeMenu()
          } else if (event.key === 'Enter' && (event.metaKey || event.ctrlKey) && !event.nativeEvent.isComposing) {
            event.preventDefault()
            if (!popup) event.currentTarget.requestSubmit()
          }
        }}
      >
        <div className="ask-surface">
          <textarea
            ref={questionField} id="ask-question" data-autofocus rows={2} maxLength={500}
            aria-label="Question" aria-invalid={!!error} aria-describedby={error ? 'ask-error' : undefined}
            value={question} placeholder="Ask about a paper, model or research claim…"
            onChange={event => { setQuestion(event.target.value); setError(null) }}
          />
          {question.length >= 400 && <p className="ask-counter">{question.length}/500</p>}
          {showContext && (
            <div className="ask-context">
              <label htmlFor="ask-context">Context <span>{context.length}/2000</span></label>
              <textarea ref={contextField} id="ask-context" rows={2} maxLength={2000}
                placeholder="Hardware, model size, constraints or previous results…"
                value={context} onChange={event => setContext(event.target.value)} />
            </div>
          )}
          <div className="ask-toolbar">
            <button type="button" className={cx('ask-pill ask-add', !!context.trim() && 'has-context')}
              aria-label={showContext ? 'Hide context' : context.trim() ? 'Edit context' : 'Add context'}
              title={showContext ? 'Hide context' : context.trim() ? 'Edit context' : 'Add context'}
              aria-expanded={showContext} onClick={() => {
                setShowContext(!showContext)
                if (!showContext) requestAnimationFrame(() => contextField.current?.focus())
              }}>
              {showContext ? <X aria-hidden /> : context.trim() ? <Check aria-hidden /> : <Plus aria-hidden />}
              <span>{showContext ? 'Hide' : 'Context'}</span>
            </button>
            <button type="button" className="ask-pill ask-examples" aria-label="Example questions"
              aria-expanded={popup === 'examples'} aria-controls={popup === 'examples' ? 'ask-options' : undefined}
              onClick={e => toggleMenu(e.currentTarget, 'examples')}>
              Examples <ChevronDown aria-hidden />
            </button>
            <button type="button" className="ask-provider" aria-label={`Provider routing, ${provider ? providerLabel(provider) : 'Automatic'}`}
              aria-expanded={popup === 'providers'} aria-controls={popup === 'providers' ? 'ask-options' : undefined}
              onClick={e => toggleMenu(e.currentTarget, 'providers')}>
              <span className="ask-provider-icon">{provider ? <ProviderDot provider={provider} /> : <Sparkles aria-hidden />}</span>
              <span>{selected?.short ?? (provider ? providerLabel(provider) : 'Auto')}</span>
              <ChevronDown aria-hidden />
            </button>
            <button type="button" aria-label="How research works" title="How research works" aria-expanded={showGuide}
              className="ask-pill ask-guide" onClick={() => setShowGuide(!showGuide)}>
              <CircleHelp aria-hidden />
            </button>
            <button type="submit" className="ask-pill ask-send" title="Start research (Ctrl or ⌘ + Enter)"
              aria-label="Start research" disabled={ask.isPending} data-ready={question.trim().length >= 8}>
              {ask.isPending ? <LoaderCircle className="spin" aria-hidden /> : <ArrowUp aria-hidden />}
            </button>
            {popup && (
              <div ref={options} role="group" id="ask-options" aria-label={popup === 'providers' ? 'Provider options' : 'Example questions'}
                key={popup} className={`ask-options ask-${popup}-menu`}
                onBlur={event => {
                  if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) setPopup(null)
                }}
                onKeyDown={event => {
                  if (event.key === 'Enter' && event.target instanceof HTMLInputElement) event.preventDefault()
                  if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return
                  const items = Array.from(event.currentTarget.querySelectorAll<HTMLElement>('input, button:not(:disabled)'))
                  const current = items.indexOf(event.target as HTMLElement)
                  event.preventDefault()
                  items[(current + (event.key === 'ArrowUp' ? -1 : 1) + items.length) % items.length]?.focus()
                }}>
                {popup === 'examples' ? EXAMPLES.map(example => (
                  <button type="button" key={example} onClick={() => {
                    setQuestion(example)
                    setError(null)
                    setPopup(null)
                    questionField.current?.focus()
                  }}>
                    {example}{question === example && <Check aria-hidden />}
                  </button>
                )) : (
                  <>
                    <label className="ask-search">
                      <Search aria-hidden />
                      <input type="search" value={filter} aria-label="Search providers" placeholder="Search providers"
                        onChange={event => setFilter(event.target.value)} />
                    </label>
                    <button type="button" role="switch" aria-checked={!provider} disabled={!allowOverride || !providers.data?.length}
                      onClick={() => {
                        setOverride(provider ? null : (providers.data?.find(p => p.enabled)?.id ?? providers.data?.[0]?.id ?? null))
                        closeMenu()
                      }}>
                      Automatic <span className="ask-toggle" aria-hidden />
                    </button>
                    {!allowOverride && <p>Provider selection is managed by your workspace.</p>}
                    {providers.isLoading && <p>Loading providers…</p>}
                    {providers.isError && <p>Providers are unavailable. Try automatic routing.</p>}
                    {choices?.length === 0 && <p>No matching providers.</p>}
                    {choices?.map(p => (
                      <button key={p.id} type="button" aria-pressed={p.id === provider} disabled={!allowOverride}
                        onClick={() => { setOverride(p.id); closeMenu() }}>
                        <span className="ask-provider-icon"><ProviderDot provider={p.id} /></span>
                        <span>{p.short}<small>{p.model}</small></span>
                        <span className="ask-provider-status">{p.enabled ? STATUS_SHORT[p.status] : 'Disabled'}</span>
                        {p.id === provider && <Check aria-hidden />}
                      </button>
                    ))}
                  </>
                )}
              </div>
            )}
          </div>
        </div>
        {showStrip && (
          <div className="ask-strip">
            <span>7 steps <span>· {provider ? providerLabel(provider) : policy}</span></span>
            <button type="submit" disabled={ask.isPending}>{ask.isPending ? 'Starting…' : 'Start research'}</button>
            <button type="button" aria-label="Dismiss research shortcut" onClick={() => setShowStrip(false)}><X aria-hidden /></button>
          </div>
        )}
        {error && <p className="ask-alert" role="alert" id="ask-error">{error}</p>}
        {showGuide && (
          <div className="ask-guide-text">
            <p>The agent searches arXiv, checks claims against exact quotes, flags contradictions and drafts a belief for review.</p>
            <p>{provider
              ? `${providerLabel(provider)} is requested for model tasks.`
              : `Your ${policy.toLowerCase()} policy chooses a provider for each task.`}
              {routing.data?.autoFallback && ' A fallback can take over if a provider fails.'}</p>
            <p>Press Ctrl or ⌘ + Enter to start research.</p>
          </div>
        )}
      </form>
    </Modal>
  )
}
