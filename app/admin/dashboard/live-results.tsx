'use client';

import useSWR from 'swr';
import { Card } from '@/components/ui/shared';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function LiveResults() {
    const { data, error, isLoading } = useSWR('/api/stats', fetcher, {
        refreshInterval: 1000, // Poll every 1 second
    });

    if (error) return <div className="p-4 rounded-lg bg-red-500/10 text-red-500 text-center font-medium">Failed to load real-time data</div>;
    if (isLoading) return <div className="p-8 text-center text-zinc-500 animate-pulse">Loading live updates...</div>;

    const { votersCount, votesCount, candidates } = data;

    return (
        <div className="space-y-6 animate-fade-in">
            <div className="flex items-center gap-4 mb-4">
                <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                </span>
                <span className="text-sm font-medium text-blue-600 dark:text-blue-400">Live Updates Active</span>
                <span className="text-zinc-300 dark:text-zinc-700">|</span>
                <span className="text-zinc-500 text-sm">
                    Total Cast: <span className="font-bold text-zinc-900 dark:text-zinc-100">{votesCount}</span> / {votersCount}
                </span>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
                {candidates.map((candidate: any, index: number) => {
                    const percentage = votesCount > 0 ? (candidate.votes / votesCount) * 100 : 0;

                    return (
                        <Card key={candidate.id} className="relative overflow-hidden group border-2 border-transparent hover:border-zinc-200 dark:hover:border-zinc-800 transition-all">
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-4">
                                    <div>
                                        <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">{candidate.name}</div>
                                        <div className="text-sm font-medium text-zinc-500 mt-1">{candidate.party}</div>
                                    </div>
                                    <div className="text-right">
                                        <div className="text-4xl font-bold text-blue-600 dark:text-blue-500 tabular-nums">
                                            {candidate.votes}
                                        </div>
                                        <div className="text-xs text-zinc-400 font-medium mt-1">VOTES</div>
                                    </div>
                                </div>

                                <div className="relative h-2 w-full bg-zinc-100 dark:bg-zinc-800 rounded-full overflow-hidden">
                                    <div
                                        className="absolute top-0 left-0 h-full bg-blue-500 rounded-full transition-all duration-1000 ease-out"
                                        style={{ width: `${percentage}%` }}
                                    />
                                </div>
                                <div className="text-right text-xs text-zinc-400 mt-2 font-medium">
                                    {percentage.toFixed(1)}%
                                </div>
                            </div>
                        </Card>
                    )
                })}
            </div>
        </div>
    );
}
