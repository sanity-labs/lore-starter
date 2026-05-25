'use client'

import {useState} from 'react'

interface Turn {
  role: 'user' | 'assistant'
  content: string
}

export function ChatSidebar({
  displayName,
  placeholder,
}: {
  displayName: string
  placeholder: string
}) {
  const [open, setOpen] = useState(false)
  const [turns, setTurns] = useState<Turn[]>([])
  const [draft, setDraft] = useState('')
  const [loading, setLoading] = useState(false)

  async function send() {
    if (!draft.trim() || loading) return
    const message = draft.trim()
    setDraft('')
    setLoading(true)

    const next = [...turns, {role: 'user' as const, content: message}]
    setTurns(next)

    try {
      const res = await fetch('/api/agent/chat', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message}),
      })
      const data = await res.json()
      const reply =
        typeof data?.response === 'string'
          ? data.response
          : typeof data?.response?.text === 'string'
            ? data.response.text
            : "I couldn't answer that one. Try again?"

      setTurns([...next, {role: 'assistant', content: reply}])
    } catch (err) {
      setTurns([
        ...next,
        {
          role: 'assistant',
          content:
            err instanceof Error
              ? `Something went wrong: ${err.message}`
              : 'Something went wrong.',
        },
      ])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="fixed bottom-6 right-6 z-10 rounded-full border border-white/15 bg-stellar px-5 py-3 text-sm text-white shadow-xl hover:border-accent hover:text-accent"
      >
        {displayName}
      </button>

      {open ? (
        <aside className="fixed inset-y-0 right-0 z-30 flex w-full max-w-md flex-col border-l border-white/10 bg-stellar">
          <header className="flex items-center justify-between border-b border-white/10 px-5 py-4">
            <h3 className="font-mono text-sm text-white">{displayName}</h3>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="text-sm text-white/50 hover:text-white"
              aria-label="Close sidebar"
            >
              Close
            </button>
          </header>

          <div className="flex-1 overflow-y-auto px-5 py-4">
            {turns.length === 0 ? (
              <div className="text-sm text-white/40">
                <p>Ask anything about the worlds in your dataset.</p>
                <ul className="mt-3 space-y-1.5 text-white/30">
                  <li>"What's the closest exoplanet?"</li>
                  <li>"Which world is the weirdest?"</li>
                  <li>"Have we ever seen a planet directly?"</li>
                </ul>
              </div>
            ) : null}

            <ul className="space-y-3">
              {turns.map((turn, i) => (
                <li
                  key={i}
                  className={`rounded-lg p-3 text-sm ${
                    turn.role === 'user'
                      ? 'bg-stellar-light text-white/90'
                      : 'border border-white/10 text-white/80'
                  }`}
                >
                  {turn.content}
                </li>
              ))}
              {loading ? (
                <li className="text-sm text-white/40">Thinking...</li>
              ) : null}
            </ul>
          </div>

          <footer className="border-t border-white/10 p-3">
            <div className="flex gap-2">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && !e.shiftKey) {
                    e.preventDefault()
                    send()
                  }
                }}
                placeholder={placeholder}
                className="flex-1 rounded-lg border border-white/10 bg-background px-3 py-2 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
              />
              <button
                type="button"
                onClick={send}
                disabled={loading || !draft.trim()}
                className="rounded-lg bg-accent px-3 py-2 text-sm font-medium text-background hover:bg-accent-warm disabled:opacity-50"
              >
                Send
              </button>
            </div>
          </footer>
        </aside>
      ) : null}
    </>
  )
}
