'use client'
import { useState, useEffect, useRef, useCallback } from 'react'
import OutputBlock from './OutputBlock'
import TerminalInput from './TerminalInput'
import { parseCommand } from '../lib/commands'
import type { OutputEntry, AnyResult, LLMResult } from '../lib/commands'
import styles from './Terminal.module.css'


// Lines that appear one by one when the page loads
const BOOT_LINES = [
  { text: 'YashOS v1.0.0',                                   style: 'heading' },
  { text: '──────────────────────────────────────',          style: 'dim'     },
  { text: 'Loading profile         ✓',                       style: 'success' },
  { text: 'Mounting skills         ✓',                       style: 'success' },
  { text: 'Starting Groq bridge    ✓',                       style: 'success' },
  { text: '──────────────────────────────────────',          style: 'dim'     },
  { text: "Type 'help' for commands, or ask me anything.",   style: 'ready'   },
]

// Chips shown at the bottom — quick shortcuts for non-devs
const QUICK_CMDS = ['help', 'whoami', 'skills', 'projects', 'contact', 'download resume']

export default function Terminal() {
  const [bootLines, setBootLines]     = useState<typeof BOOT_LINES>([])
  const [isBooting, setIsBooting]     = useState(true)
  const [output, setOutput]           = useState<OutputEntry[]>([])
  const [cmdHistory, setCmdHistory]   = useState<string[]>([])

  const inputRef  = useRef<HTMLInputElement>(null)
  const bottomRef = useRef<HTMLDivElement>(null)

  // conversation history sent to Groq on every LLM call
  // useRef so it doesn't cause re-renders when it updates
  const conversationRef = useRef<Array<{ role: string; content: string }>>([])

  // ── Auto-redirect mobile users to the visual page ─────────────────────────
  useEffect(() => {
    if (window.innerWidth < 768) {
      window.location.href = '/projects'
    }
  }, [])

  // ── Boot sequence: reveals one line every 160ms ──────────────────────────
  useEffect(() => {
    let i = 0
    const timer = setInterval(() => {
    if (i < BOOT_LINES.length) {
        const line = BOOT_LINES[i]   // capture BEFORE incrementing
        if (line) setBootLines(prev => [...prev, line])
        i++
    } else {
        clearInterval(timer)
        setTimeout(() => {
        setIsBooting(false)
        setTimeout(() => inputRef.current?.focus(), 80)
        }, 200)
    }
    }, 160)
    return () => clearInterval(timer)
  }, [])

  // ── Scroll to bottom whenever output or boot lines change ─────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [output, bootLines])

  // ── Ctrl+K = clear screen ─────────────────────────────────────────────────
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === 'k') {
        e.preventDefault()
        setOutput([])
        conversationRef.current = []
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [])

  // ── Click anywhere on the terminal → focus the input ─────────────────────
  const handleTerminalClick = () => inputRef.current?.focus()

  // ── Called by TerminalInput when user presses Enter ───────────────────────
  const handleSubmit = useCallback(async (raw: string) => {
    const input = raw.trim()
    if (!input) return

    setCmdHistory(prev => [...prev, input])

    const result = parseCommand(input)

    // clear: wipe everything, no output entry added
    if (result?.type === 'clear') {
      setOutput([])
      conversationRef.current = []
      return
    }

    // download: open the file and also show the text result
    if (result?.type === 'download' && 'url' in result) {
      setTimeout(() => window.open(result.url, '_blank'), 400)
    }

    // Known command — add to output and stop
    if (result !== null) {
      setOutput(prev => [...prev, { id: Date.now(), input, result }])
      return
    }

    // ── Unknown command → send to Groq ────────────────────────────────────
    const entryId = Date.now()

    // Add a placeholder entry immediately so "thinking..." shows up
    const placeholder: LLMResult = { type: 'llm', content: '', streaming: true }
    setOutput(prev => [...prev, { id: entryId, input, result: placeholder }])

    // Add user message to conversation history
    conversationRef.current.push({ role: 'user', content: input })

    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: conversationRef.current }),
      })

      if (!response.ok || !response.body) {
        throw new Error('No response body')
      }

      // Read the stream chunk by chunk
      const reader  = response.body.getReader()
      const decoder = new TextDecoder()
      let fullReply = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        const chunk = decoder.decode(value)
        fullReply  += chunk

        // Update that specific entry in the output array
        setOutput(prev =>
          prev.map(entry =>
            entry.id === entryId
              ? { ...entry, result: { type: 'llm', content: fullReply, streaming: true } as LLMResult }
              : entry
          )
        )
      }

      // Streaming done — remove the blinking cursor
      setOutput(prev =>
        prev.map(entry =>
          entry.id === entryId
            ? { ...entry, result: { type: 'llm', content: fullReply, streaming: false } as LLMResult }
            : entry
        )
      )

      // Save assistant reply to conversation history for multi-turn
      conversationRef.current.push({ role: 'assistant', content: fullReply })

    } catch {
      setOutput(prev =>
        prev.map(entry =>
          entry.id === entryId
            ? {
                ...entry,
                result: {
                  type: 'llm',
                  content: 'Sorry, something went wrong. Check your GROQ_API_KEY in .env.local.',
                  streaming: false,
                } as LLMResult,
              }
            : entry
        )
      )
    }
  }, [])

  return (
    <div className={styles.terminal} onClick={handleTerminalClick}>

      {/* Top bar with traffic-light dots */}
      <div className={styles.topbar}>
        <div className={styles.dots}>
          <span className={`${styles.dot} ${styles.dotRed}`}    />
          <span className={`${styles.dot} ${styles.dotYellow}`} />
          <span className={`${styles.dot} ${styles.dotGreen}`}  />
        </div>
        <span className={styles.topbarTitle}>yash@portfolio-os — ~/</span>
      </div>

      {/* Scrollable main area */}
      <div className={styles.body}>

        {/* Boot lines */}
        <div className={styles.boot}>
          {bootLines.map((line, i) => {
            const bootStyleMap: Record<string, string> = {
              heading: styles.heading,
              dim:     styles.dim,
              success: styles.success,
              ready:   styles.ready,
            }
            return (
              <div
                key={i}
                className={`${styles.bootLine} ${bootStyleMap[line.style] ?? ''}`}
                style={{ animationDelay: `${i * 0.05}s` }}
              >
                {line.text}
              </div>
            )
          })}
        </div>

        {/* Past commands + their results */}
        {!isBooting && output.map(entry => (
          <OutputBlock key={entry.id} entry={entry} />
        ))}

        {/* Live input row */}
        {!isBooting && (
          <TerminalInput
            ref={inputRef}
            history={cmdHistory}
            onSubmit={handleSubmit}
          />
        )}

        {/* Invisible anchor — scrolled into view on every update */}
        <div ref={bottomRef} />
      </div>

      {/* Quick-command chips — handy for non-developer visitors */}
      {!isBooting && (
        <div className={styles.chips}>
          <span className={styles.chipsLabel}>quick →</span>
          {QUICK_CMDS.map(cmd => (
            <button
              key={cmd}
              className={styles.chip}
              onClick={e => { e.stopPropagation(); handleSubmit(cmd) }}
            >
              {cmd}
            </button>
          ))}
        </div>
      )}

      {/* Bottom status bar */}
      <div className={styles.statusbar}>
        <span className={styles.statusLeft}>
          YashOS v1.1 · Next.js + Groq ·{' '}
          <a href="/projects" className={styles.visualLink}>
            not a terminal person?
          </a>
        </span>
        <div className={styles.statusRight}>
          <span><span className={styles.online}>●</span> groq online</span>
          <span>↑↓ history</span>
          <span>ctrl+k clear</span>
        </div>
      </div>

    </div>
  )
}