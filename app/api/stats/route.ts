import { NextResponse } from 'next/server';
import db from '@/lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
    try {
        const votersCount = await db.voter.count();
        const votesCount = await db.vote.count();
        const candidates = await db.candidate.findMany({
            include: {
                _count: {
                    select: { votes: true },
                },
            },
            orderBy: {
                votes: {
                    _count: 'desc',
                },
            },
        });

        const data = {
            votersCount,
            votesCount,
            candidates: candidates.map(c => ({
                id: c.id,
                name: c.name,
                party: c.party,
                votes: c._count.votes,
            })),
        };

        return NextResponse.json(data);
    } catch (error) {
        return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
    }
}
