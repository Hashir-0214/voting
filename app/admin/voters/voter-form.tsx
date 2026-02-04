'use client';

import { useActionState } from 'react';
import { createVoter } from '@/actions/voter';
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

export default function VoterForm() {
    const [state, action, pending] = useActionState(createVoter, initialState);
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
                    Voter ID (e.g. Username)
                </label>
                <Input name="voterId" placeholder="User123" required className="mt-1" />
            </div>
            <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ml-1">
                    Access Code (Password)
                </label>
                <Input name="password" type="text" placeholder="SecretCode" required className="mt-1" />
            </div>
            <div>
                <label className="text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 ml-1">
                    Full Name (Optional)
                </label>
                <Input name="name" placeholder="John Doe" className="mt-1" />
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
                {pending ? 'Adding...' : 'Add Voter'}
            </Button>
        </form>
    );
}
