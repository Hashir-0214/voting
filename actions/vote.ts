'use server'

import db from '@/lib/db';
import { getSession } from '@/lib/auth';
import { revalidatePath } from 'next/cache';
import { redirect } from 'next/navigation';

export async function castVote(prevState: any, formData: FormData) {
    const candidateId = formData.get('candidateId') as string;
    const session = await getSession();

    if (!session || session.role !== 'VOTER') {
        return { error: 'Unauthorized' };
    }

    if (!candidateId) {
        return { error: 'Please select a candidate' };
    }

    try {
        // Transaction to ensure atomicity
        await db.$transaction(async (tx) => {
            // 1. Check if voter has already voted
            const voter = await tx.voter.findUnique({
                where: { id: session.userId as string },
            });

            if (!voter || voter.hasVoted) {
                throw new Error('You have already voted or are invalid.');
            }

            // 2. Create Vote record
            await tx.vote.create({
                data: {
                    voterId: session.userId as string,
                    candidateId: candidateId,
                },
            });

            // 3. Increment candidate count (optional if using count(), but good for performance if cached)
            // Actually we just use count() in queries, so we don't strictly need to increment a field unless we want to.
            // But let's stick to relation counting.
            // However, we updated schema to have `voteCount` which is manual.
            // Let's increment it for faster reads if we use it, or just rely on aggregation.
            // In stats API we used `_count`, so `voteCount` field in Candidate schema might be redundant or needs sync.
            // Let's update it anyway to be safe.
            await tx.candidate.update({
                where: { id: candidateId },
                data: { voteCount: { increment: 1 } },
            });

            // 4. Mark voter as voted
            await tx.voter.update({
                where: { id: session.userId as string },
                data: { hasVoted: true },
            });
        });
    } catch (error: any) {
        return { error: error.message || 'Failed to cast vote' };
    }

    redirect('/vote/success');
}
