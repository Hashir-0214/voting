'use client';

import { useActionState } from 'react';
import { castVote } from '@/actions/vote';
import { Button, Card } from '@/components/ui/shared';
import { useState } from 'react';

const initialState = {
    error: '',
};

export default function VotingInterface({ candidates }: { candidates: any[] }) {
    const [state, action, pending] = useActionState(castVote, initialState);
    const [selectedId, setSelectedId] = useState<string | null>(null);

    return (
        <form action={action}>
            <input type="hidden" name="candidateId" value={selectedId || ''} />

            <div className="grid gap-4 sm:grid-cols-2 mb-8">
                {candidates.map((candidate) => (
                    <div
                        key={candidate.id}
                        onClick={() => setSelectedId(candidate.id)}
                        className={`cursor-pointer transition-all duration-200 ${selectedId === candidate.id ? 'transform scale-[1.02]' : 'hover:scale-[1.01]'}`}
                    >
                        <Card className={`h-full border-2 transition-colors ${selectedId === candidate.id ? 'border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'border-transparent hover:border-zinc-200 dark:hover:border-zinc-700'}`}>
                            <div className="flex flex-col h-full justify-between">
                                <div>
                                    <h3 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">{candidate.name}</h3>
                                    <p className="text-zinc-500 dark:text-zinc-400 text-sm mt-1">{candidate.party}</p>
                                </div>
                                <div className={`mt-4 w-6 h-6 rounded-full border-2 flex items-center justify-center ${selectedId === candidate.id ? 'border-blue-500 bg-blue-500' : 'border-zinc-300 dark:border-zinc-600'}`}>
                                    {selectedId === candidate.id && <div className="w-2.5 h-2.5 rounded-full bg-white" />}
                                </div>
                            </div>
                        </Card>
                    </div>
                ))}
            </div>

            {state?.error && (
                <div className="mb-6 p-4 bg-red-500/10 text-red-500 rounded-lg text-center font-medium">
                    {state.error}
                </div>
            )}

            <Button
                type="submit"
                disabled={!selectedId || pending}
                className="w-full py-4 text-lg shadow-xl shadow-blue-500/20"
            >
                {pending ? 'Submitting Vote...' : 'Confirm Vote'}
            </Button>
        </form>
    );
}
