import {NextRequest, NextResponse} from 'next/server'

import {askStargazer} from '../../../../lib/agents/context'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const message = typeof body?.message === 'string' ? body.message.trim() : ''

    if (!message) {
      return NextResponse.json({error: 'Missing "message" in body.'}, {status: 400})
    }

    const response = await askStargazer(message)

    return NextResponse.json({ok: true, response})
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({error: message}, {status: 500})
  }
}
