'use client';

import { useActionState } from 'react';
import { loginVoter } from '@/actions/auth';
import { Button, Input } from '@/components/ui/shared';

const initialState = {
    error: '',
};

export default function VoterLoginPage() {
    const [state, action, pending] = useActionState(loginVoter, initialState);

    return (
        <div className="flex min-h-screen w-full bg-zinc-50 dark:bg-black overflow-hidden">
            {/* Left Side - Form */}
            <div className="w-full lg:w-1/2 flex items-center justify-center p-8 lg:p-16 relative z-10">
                <div className="w-full max-w-md space-y-8 animate-fade-in-up">
                    <div className="space-y-2">
                        <div className="inline-block px-3 py-1 bg-emerald-500/10 rounded-full text-emerald-600 text-xs font-semibold tracking-wider uppercase mb-2">
                            Secure Ballot Access
                        </div>
                        <h1 className="text-4xl font-bold text-zinc-900 dark:text-zinc-50">Welcome Voter</h1>
                        <p className="text-zinc-500 dark:text-zinc-400">Please authenticate to access the voting terminal.</p>
                    </div>

                    <form action={action} className="space-y-5">
                        <div className="space-y-1.5 step-1">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Voter Identifier</label>
                            <Input
                                name="voterId"
                                placeholder="Enter your Voter ID"
                                required
                                className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus:border-emerald-500 dark:focus:border-emerald-500 transition-colors h-14 text-lg"
                            />
                        </div>
                        <div className="space-y-1.5 step-2">
                            <label className="text-sm font-medium text-zinc-700 dark:text-zinc-300">Access Key</label>
                            <Input
                                name="password"
                                type="password"
                                placeholder="••••••••"
                                required
                                className="bg-white dark:bg-zinc-900 border-zinc-200 dark:border-zinc-800 focus:border-emerald-500 dark:focus:border-emerald-500 transition-colors h-14 text-lg tracking-widest"
                            />
                        </div>

                        {state?.error && (
                            <div className="p-4 bg-red-500/5 border border-red-500/20 rounded-xl text-red-500 text-sm font-medium text-center">
                                {state.error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full h-14 text-lg bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl transition-all hover:scale-[1.02] shadow-lg shadow-emerald-500/20 mt-4"
                            disabled={pending}
                        >
                            {pending ? (
                                <span className="flex items-center gap-2">
                                    <span className="w-4 h-4 border-2 border-white/50 border-t-white rounded-full animate-spin" />
                                    Verifying...
                                </span>
                            ) : 'Enter Voting Booth'}
                        </Button>
                    </form>

                    <div className="pt-8 text-center text-xs text-zinc-400">
                        Protected by end-to-end encryption. Your vote remains anonymous.
                    </div>
                </div>
            </div>

            {/* Right Side - Visuals */}
            <div className="hidden lg:flex w-1/2 bg-zinc-900 relative justify-center items-center overflow-hidden">
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-emerald-900/40 via-zinc-900 to-zinc-950"></div>
                <div className="absolute inset-0 bg-[url('/grid-pattern.svg')] opacity-20"></div>

                {/* Abstract Representation of a Ballot Box */}
                <div className="relative z-10 w-96 h-96">
                    <div className="absolute inset-0 bg-emerald-500/30 rounded-full blur-[100px] animate-pulse-subtle"></div>
                    <div className="relative z-10 bg-zinc-800/50 backdrop-blur-2xl border border-white/10 p-8 rounded-3xl shadow-2xl skew-y-6 transform transition-transform duration-1000 hover:skew-y-3 hover:scale-105">
                        <div className="h-6 w-24 bg-emerald-500 rounded-full mb-6"></div>
                        <div className="space-y-4 opacity-50">
                            <div className="h-4 w-full bg-white/20 rounded"></div>
                            <div className="h-4 w-3/4 bg-white/20 rounded"></div>
                            <div className="h-4 w-5/6 bg-white/20 rounded"></div>
                        </div>
                        <div className="mt-12 flex justify-end">
                            <div className="h-12 w-12 rounded-full border-4 border-emerald-500/50 flex items-center justify-center">
                                <div className="h-4 w-4 bg-emerald-500 rounded-full animate-bounce"></div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
