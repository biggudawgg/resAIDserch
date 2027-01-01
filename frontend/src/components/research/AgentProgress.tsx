/**
 * Run timing and routing log formatting adapted from this project's KokonutUI
 * AI Loading State port. Copyright (c) Kokonut Labs, MIT License.
 * https://kokonutui.com/docs/ai/ai-loading
 */
import { useEffect, useId, useState } from 'react'
import { AudioLines, Check, ChevronDown, FileText, LoaderCircle, Minus, Radio, Search, X } from 'lucide-react'
import type { RunDetail, RunStep } from '../../api/types'
import { formatNumber, formatUsdPrecise } from '../../lib/format'
import { executorLabel, providerLabel } from '../../lib/providers'

/** What a step did, as log lines: where it was routed, why, any fallback, and the result once there is one. */
function logOf(step: RunStep): string[] {
  const lines: string[] = []
  if (step.status === 'skipped') return [step.detail || step.routeReason || 'No reason recorded.']
  if (step.fallbackFrom) lines.push(`${providerLabel(step.fallbackFrom)} failed, switched to the fallback`)
  if (step.routedTo) lines.push(`routed to ${providerLabel(step.routedTo)}${step.model ? ` · ${step.model}` : ''}`)
  else if (step.executor === 'arxiv') lines.push('arXiv API keyword search')
  else if (step.executor === 'local') lines.push('local processing, no model call')
  if (step.routeReason) lines.push(`why: ${step.routeReason}`)
  if (step.detail) lines.push(step.detail)
  return lines
}

const formatClock = (seconds: number) =>
  seconds < 60 ? `${seconds}s` : `${Math.floor(seconds / 60)}m ${(seconds % 60).toString().padStart(2, '0')}s`

const formatStepTime = (ms: number) => (ms < 10_000 ? `${(ms / 1000).toFixed(1)}s` : `${Math.round(ms / 1000)}s`)

/** Seconds since the run started on the server, ticking while it runs. */
function useElapsed(startedAt: string, finishedAt: string | null, running: boolean) {
  const start = Date.parse(startedAt)
  const compute = () => Math.max(0, Math.floor(((finishedAt ? Date.parse(finishedAt) : Date.now()) - start) / 1000))
  const [seconds, setSeconds] = useState(compute)
  useEffect(() => {
    setSeconds(compute())
    if (!running) return
    const id = window.setInterval(() => setSeconds(compute()), 500)
    return () => window.clearInterval(id)
    // compute only reads the props listed here.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startedAt, finishedAt, running])
  return seconds
}


type View = 'Activity' | 'Routing' | 'Usage'
const views: View[] = ['Activity', 'Routing', 'Usage']

function StageLog({ step, view }: { step: RunStep, view: View }) {
  const Icon = step.executor === 'arxiv' ? Search : FileText
  const input = step.inputTokens ?? 0
  const output = step.outputTokens ?? 0
  const lines = view === 'Usage'
    ? [`${formatNumber(input)} input tokens · ${formatNumber(output)} output tokens`,
        `${formatUsdPrecise(step.costUsd ?? 0)}${step.durationMs == null ? '' : ' · ' + formatStepTime(step.durationMs)}`]
    : view === 'Routing'
      ? [executorLabel(step), step.routeReason, step.fallbackFrom && `Fallback from ${providerLabel(step.fallbackFrom)}`].filter(Boolean)
      : logOf(step)
  return (
    <div className="agent-log">
      <span className="agent-source"><Icon size={14} aria-hidden />{step.short || step.label}</span>
      <ul>
        {(lines.length ? lines : [step.description || 'Waiting for a stage update.']).map((line, index) => <li key={index}>{line}</li>)}
      </ul>
    </div>
  )
}

export function AgentProgress({ run }: { run: RunDetail }) {
  const listId = useId()
  const { steps } = run
  const running = steps.find(step => step.status === 'running')
  const failed = steps.find(step => step.status === 'failed')
  const complete = run.status === 'completed'
  const active = run.status === 'running'
  const seconds = useElapsed(run.startedAt, run.finishedAt, active)
  const [isOpen, setIsOpen] = useState(!complete)
  const [view, setView] = useState<View>('Activity')
  const [pinned, setPinned] = useState<string | null>(null)

  // Fold finished runs so the findings are immediately available below.
  useEffect(() => {
    setIsOpen(!complete)
    setPinned(null)
  }, [complete])

  const done = steps.filter(step => step.status === 'done').length
  const skipped = steps.filter(step => step.status === 'skipped').length
  const fallbacks = steps.filter(step => step.fallbackFrom).length
  const settled = done + skipped
  const summary = `${done} done · ${skipped} skipped${fallbacks ? ' · ' + fallbacks + ' via fallback' : ''}`
  const current = failed ?? running ?? [...steps].reverse().find(step => step.status === 'done') ?? steps[0]
  const selected = steps.find(step => step.key === pinned) ?? current
  const status = run.status === 'failed' ? `Stopped at ${failed?.short || failed?.label || 'a stage'}`
    : complete ? `Completed in ${formatClock(seconds)}`
    : !active ? 'Cancelled' : running?.short || running?.label || 'Getting ready'
  const tone = run.status === 'failed' ? 'error' : complete ? 'ready' : running?.executor === 'arxiv' ? 'search' : 'working'

  return (
    <section className="agent-monitor" data-tone={tone} aria-label="Research agent">
      <button type="button" className="agent-toggle" aria-controls={listId} aria-expanded={isOpen}
        onClick={() => setIsOpen(!isOpen)}>
        <span className="agent-identity"><AudioLines size={23} strokeWidth={2.4} aria-hidden />Research Agent</span>
        <output className="agent-status">{status}<span aria-hidden /></output>
        {!isOpen && <span className="agent-summary">{summary} <ChevronDown size={15} aria-hidden /></span>}
      </button>
      <div className="agent-progress" role="progressbar" aria-label="Stages processed"
        aria-valuemin={0} aria-valuemax={Math.max(1, steps.length)} aria-valuenow={settled} aria-valuetext={summary}>
        <span style={{ width: `${100 * settled / Math.max(1, steps.length)}%` }} />
      </div>

      <div className="agent-body" id={listId} hidden={!isOpen}>
        <div className="agent-checklist">
          <div><strong>Research pipeline</strong> <span>{settled} / {steps.length}</span></div>
          <ol>
            {steps.map(step => (
              <li key={step.key} className={`agent-stage is-${step.status}`}>
                <button type="button" aria-pressed={pinned === step.key}
                  onClick={() => { setPinned(pinned === step.key ? null : step.key); setView('Activity') }}>
                  <span className="agent-mark" aria-hidden>
                    {step.status === 'done' && <Check size={11} strokeWidth={3} />}
                    {step.status === 'running' && <LoaderCircle className="spin" size={17} />}
                    {step.status === 'skipped' && <Minus size={12} />}
                    {step.status === 'failed' && <X size={12} />}
                  </span>
                  <span className="agent-label">{step.label}</span>
                  <span className={step.status === 'skipped' || step.status === 'failed' ? 'agent-outcome' : 'sr-only'}>{step.status}</span>
                  {step.fallbackFrom && <span className="agent-fallback">fallback</span>}
                  {step.status === 'skipped' && <span className="agent-inspect">Stage details</span>}
                  {step.durationMs != null && <span className="agent-duration">{formatStepTime(step.durationMs)}</span>}
                </button>
              </li>
            ))}
          </ol>
        </div>

        {selected && <StageLog key={selected.key} step={selected} view={view} />}
        <div className="agent-footer">
          <div className="agent-tabs" role="group" aria-label="Stage information">
            {views.map(tab => (
              <button key={tab} type="button" aria-pressed={view === tab} onClick={() => setView(tab)}>{tab}</button>
            ))}
            {selected && (
              <span className="agent-model" title={selected.model || undefined}>
                {selected.model || (selected.routedTo ? providerLabel(selected.routedTo) : providerLabel(selected.executor))}
              </span>
            )}
          </div>
          <div className="agent-telemetry">
            <span className="agent-costs">
              {run.totals && <>
                <span>{formatNumber(run.totals.inputTokens + run.totals.outputTokens)} tokens</span>
                <span>{formatUsdPrecise(run.totals.costUsd)}</span>
              </>}
              <span>{formatClock(seconds)}</span>
            </span>
            {pinned && <button type="button" onClick={() => setPinned(null)}>
              <Radio size={13} aria-hidden />{active ? 'Follow live' : 'Latest'}
            </button>}
            <button type="button" aria-label="Collapse research agent" onClick={() => setIsOpen(false)}><X size={15} aria-hidden /></button>
          </div>
        </div>
      </div>
    </section>
  )
}
