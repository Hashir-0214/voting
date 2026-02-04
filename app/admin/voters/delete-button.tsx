'use client';

import { deleteVoter } from '@/actions/voter';
import { useTransition } from 'react';

export function DeleteVoterButton({ id }: { id: string }) {
    const [isPending, startTransition] = useTransition();

    return (
        <form action={deleteVoter}>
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
