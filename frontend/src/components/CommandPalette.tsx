import { CornerDownLeft, Search } from 'lucide-react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { KeyboardEvent as ReactKeyboardEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import type { User } from '../types/auth'
import { permittedNavItems } from '../lib/apps'

type Props = { user: User; open: boolean; onClose: () => void }

export default function CommandPalette({ user, open, onClose }: Props) {
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const navigate = useNavigate()

  const items = useMemo(() => permittedNavItems(user), [user])
  const matches = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return items.slice(0, 10)
    return items
      .filter((item) => `${item.label} ${item.path} ${item.hint}`.toLowerCase().includes(q))
      .slice(0, 10)
  }, [items, query])

  useEffect(() => {
    if (!open) return
    setQuery('')
    setIndex(0)
    const frame = window.requestAnimationFrame(() => inputRef.current?.focus())
    return () => window.cancelAnimationFrame(frame)
  }, [open])

  if (!open) return null

  const run = (path: string) => {
    navigate(path)
    onClose()
  }

  const onKeyDown = (event: ReactKeyboardEvent) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setIndex((current) => Math.min(current + 1, matches.length - 1))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setIndex((current) => Math.max(current - 1, 0))
      return
    }
    if (event.key === 'Enter') {
      event.preventDefault()
      const target = matches[index]
      if (target) run(target.path)
    }
  }

  return (
    <div className="command-overlay" role="dialog" aria-modal="true" aria-label="Command search" onClick={onClose}>
      <div className="palette-panel" onClick={(event) => event.stopPropagation()}>
        <div className="palette-input-row">
          <span className="palette-prompt">$</span>
          <Search size={15} className="palette-search-icon" aria-hidden="true" />
          <input
            ref={inputRef}
            className="palette-input"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setIndex(0)
            }}
            onKeyDown={onKeyDown}
            placeholder="Run a command or open an app…"
          />
          <kbd className="palette-kbd">esc</kbd>
        </div>
        {matches.length ? (
          <div className="palette-list">
            {matches.map((item, itemIndex) => (
              <button
                className={`palette-item ${itemIndex === index ? 'active' : ''}`}
                key={item.path}
                type="button"
                onMouseEnter={() => setIndex(itemIndex)}
                onClick={() => run(item.path)}
              >
                <span className="palette-icon"><item.icon size={15} /></span>
                <span className="palette-label">{item.label}</span>
                <span className="palette-path">{item.path}</span>
              </button>
            ))}
          </div>
        ) : (
          <div className="palette-empty">No matching apps — try “contacts”, “campaigns”, “domains”…</div>
        )}
        <div className="palette-footer">
          <span><b>↑↓</b> navigate</span>
          <span><CornerDownLeft size={11} /><b>↵</b> open</span>
          <span><b>esc</b> close</span>
        </div>
      </div>
    </div>
  )
}