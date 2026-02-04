'use client';

import { useActionState } from 'react';
import { loginAdmin } from '@/actions/auth';
import { Button, Input } from '@/components/ui/shared';

const initialState = {
    error: '',
};

export default function AdminLoginPage() {
    const [state, action, pending] = useActionState(loginAdmin, initialState);

    return (
        <div className="flex min-h-screen items-center justify-center bg-black p-4 relative overflow-hidden">
            {/* Cybernetic Background */}
            <div className="absolute inset-0 z-0 opacity-40">
                <div className="absolute top-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-blue-500 to-transparent animate-pulse-subtle"></div>
                <div className="absolute bottom-0 right-0 w-full h-[1px] bg-linear-to-r from-transparent via-purple-500 to-transparent animate-pulse-subtle"></div>
                <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[120px]"></div>
                <div className="absolute bottom-[20%] right-[20%] w-[400px] h-[400px] bg-purple-600/10 rounded-full blur-[120px]"></div>
            </div>

            <div className="z-10 w-full max-w-md">
                <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-2xl shadow-2xl p-10 overflow-hidden relative group">
                    {/* Scan-line effect */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-white/20 to-transparent translate-x-[-100%] group-hover:animate-[scan_2s_ease-in-out_infinite]"></div>

                    <div className="text-center mb-10">
                        <div className="w-16 h-16 bg-zinc-950 border border-zinc-800 rounded-2xl mx-auto flex items-center justify-center mb-4 shadow-inner">
                            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-8 h-8 text-blue-500">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75 22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3-4.5 16.5" />
                            </svg>
                        </div>
                        <h1 className="text-3xl font-bold text-white tracking-tight">System Admin</h1>
                        <p className="text-zinc-500 mt-2 text-sm uppercase tracking-widest">Restricted Access Level 5</p>
                    </div>

                    <form action={action} className="space-y-6">
                        <div className="space-y-2">
                            <Input
                                name="username"
                                placeholder="ADMIN_ID"
                                required
                                className="bg-black/50 border-zinc-800 text-white placeholder:text-zinc-700 h-12 focus:border-blue-500 font-mono"
                            />
                        </div>
                        <div className="space-y-2">
                            <Input
                                name="password"
                                type="password"
                                placeholder="PASS_KEY"
                                required
                                className="bg-black/50 border-zinc-800 text-white placeholder:text-zinc-700 h-12 focus:border-purple-500 font-mono tracking-widest"
                            />
                        </div>

                        {state?.error && (
                            <div className="px-4 py-3 bg-red-900/20 border-l-2 border-red-500 text-red-400 text-xs font-mono">
                                ERROR: {state.error}
                            </div>
                        )}

                        <Button
                            type="submit"
                            className="w-full h-12 bg-white text-black hover:bg-zinc-200 mt-2 font-bold uppercase tracking-wide rounded-lg"
                            disabled={pending}
                        >
                            {pending ? 'Initializing Session...' : 'Authenticate'}
                        </Button>
                    </form>

                    <div className="mt-8 flex justify-between items-center text-[10px] text-zinc-600 font-mono uppercase">
                        <span>Status: Secure</span>
                        <span className="animate-pulse text-green-500">● Online</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
