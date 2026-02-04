'use client';

import { useActionState } from 'react';
import { createCandidate } from '@/actions/candidate';
import { Button, Input } from '@/components/ui/shared';
import { useEffect, useRef } from 'react';

type State = {
    error?: string;
    success?: string;
};

const initialState: State = {
    error: '',
    success: '',
};

export default function CandidateForm() {
    const [state, action, pending] = useActionState(createCandidate, initialState);
    const formRef = useRef<HTMLFormElement>(null);

    useEffect(() => {
        if (state?.success && formRef.current) {
            formRef.current.reset();
        }
    }, [state?.success]);

    return (
        <form ref={formRef} action={action} className="space-y-4">
            <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ml-1">
                    Candidate Name
                </label>
                <Input name="name" placeholder="Jane Smith" required className="mt-1" />
            </div>
            <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ml-1">
                    Party / Affiliation
                </label>
                <Input name="party" placeholder="Green Party" className="mt-1" />
            </div>

            {state?.error && (
                <p className="text-sm text-red-500 font-medium bg-red-500/10 py-2 px-3 rounded-lg">
                    {state.error}
                </p>
            )}
            {state?.success && (
                <p className="text-sm text-green-500 font-medium bg-green-500/10 py-2 px-3 rounded-lg">
                    {state.success}
                </p>
            )}

            <Button type="submit" className="w-full" disabled={pending}>
                {pending ? 'Adding...' : 'Add Candidate'}
            </Button>
        </form>
    );
}
