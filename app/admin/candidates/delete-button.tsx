'use client';

import { deleteCandidate } from '@/actions/candidate';
import { useTransition } from 'react';

export function DeleteCandidateButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition();

    return (
        <form action={deleteCandidate}>
            <input type="hidden" name="id" value={id} />
            <button
                type="submit"
                disabled={isPending}
                className="text-xs text-red-500 hover:text-red-600 font-medium disabled:opacity-50"
            >
                {isPending ? 'Deleting...' : 'Remove'}
            </button>
        </form>
    );
}
