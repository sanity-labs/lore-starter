import type {Metadata} from 'next'
import './globals.css'

import {Header} from '../components/Header'
import {ChatSidebar} from '../components/ChatSidebar'
import {pack} from '../lib/pack'

export const metadata: Metadata = {
  title: `Lore / ${pack.displayName}`,
  description: pack.description,
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="en">
      <body>
        <Header packName={pack.displayName} />
        <main>{children}</main>
        <ChatSidebar
          displayName={pack.agentContext?.displayName ?? 'Ask'}
          placeholder={pack.agentContext?.placeholder ?? 'Ask a question...'}
        />
        <footer className="border-t border-white/10 px-6 py-8 text-center text-xs text-white/40">
          <p>
            Built with{' '}
            <a href="https://sanity.io" className="text-white/60 hover:text-white">
              Sanity
            </a>{' '}
            and{' '}
            <a href="https://replit.com" className="text-white/60 hover:text-white">
              Replit
            </a>{' '}
            for the Builder Challenge.
          </p>
          {pack.source ? (
            <p className="mt-2">
              Data from{' '}
              <a
                href={pack.source.url}
                target="_blank"
                rel="noreferrer"
                className="text-white/60 hover:text-white"
              >
                {pack.source.name}
              </a>{' '}
              ({pack.source.license}).
            </p>
          ) : null}
        </footer>
      </body>
    </html>
  )
}
