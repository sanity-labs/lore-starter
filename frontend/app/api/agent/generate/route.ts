import {NextRequest, NextResponse} from 'next/server'

import {generateExoplanet} from '../../../../lib/agents/generate'

export const runtime = 'nodejs'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const premise = typeof body?.premise === 'string' ? body.premise.trim() : ''

    if (!premise) {
      return NextResponse.json({error: 'Missing "premise" in body.'}, {status: 400})
    }

    const result = await generateExoplanet(premise)

    return NextResponse.json({ok: true, result})
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error'
    return NextResponse.json({error: message}, {status: 500})
  }
}
