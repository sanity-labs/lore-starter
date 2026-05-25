'use client'

import {useState} from 'react'

export function GenerateButton() {
  const [open, setOpen] = useState(false)
  const [premise, setPremise] = useState('')
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [message, setMessage] = useState('')

  async function submit() {
    if (!premise.trim()) return
    setStatus('loading')
    setMessage('')

    try {
      const res = await fetch('/api/agent/generate', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({premise}),
      })
      const data = await res.json()
      if (!res.ok) throw new Error(data?.error ?? 'Generate failed')

      setStatus('success')
      setMessage('Drafted. Open your Studio to review and publish.')
    } catch (err) {
      setStatus('error')
      setMessage(err instanceof Error ? err.message : 'Something went wrong.')
    }
  }

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-background hover:bg-accent-warm"
      >
        Generate
      </button>

      {open ? (
        <div className="fixed inset-0 z-20 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-lg rounded-2xl border border-white/10 bg-stellar p-6">
            <h3 className="font-mono text-lg text-white">Draft a new world</h3>
            <p className="mt-1 text-sm text-white/60">
              Describe a premise in a sentence or two. Agent API drafts a planet that matches the
              schema. Review and publish from the hosted Studio.
            </p>

            <textarea
              value={premise}
              onChange={(e) => setPremise(e.target.value)}
              placeholder="A small moon-like world covered in glass..."
              rows={3}
              className="mt-4 w-full rounded-lg border border-white/10 bg-background p-3 text-sm text-white placeholder:text-white/30 focus:border-accent focus:outline-none"
            />

            {message ? (
              <p
                className={`mt-3 text-sm ${
                  status === 'error' ? 'text-red-400' : 'text-white/70'
                }`}
              >
                {message}
              </p>
            ) : null}

            <div className="mt-4 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => {
                  setOpen(false)
                  setStatus('idle')
                  setMessage('')
                  setPremise('')
                }}
                className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/80 hover:border-white/30"
              >
                Close
              </button>
              <button
                type="button"
                onClick={submit}
                disabled={status === 'loading' || !premise.trim()}
                className="rounded-full bg-accent px-4 py-2 text-sm font-medium text-background hover:bg-accent-warm disabled:opacity-50"
              >
                {status === 'loading' ? 'Drafting...' : 'Generate'}
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
