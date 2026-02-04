import { Card } from "@/components/ui/shared";
import db from "@/lib/db";
import LiveResults from "./live-results";

async function getStats() {
    const votersCount = await db.voter.count();
    const votesCount = await db.vote.count();
    const candidatesCount = await db.candidate.count();

    return { votersCount, votesCount, candidatesCount };
}

export default async function AdminDashboardPage() {
    const stats = await getStats();

    return (
        <div className="space-y-8 animate-fade-in">
            <div className="flex flex-col gap-2">
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Dashboard</h2>
                <p className="text-zinc-500 dark:text-zinc-400">Live overview of the election status.</p>
            </div>

            <div className="grid gap-4 md:grid-cols-3">
                <Card className="hover:border-blue-500/30 transition-colors">
                    <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Total Voters</div>
                    <div className="text-5xl font-bold text-zinc-900 dark:text-zinc-50 mt-4">{stats.votersCount}</div>
                </Card>
                <Card className="hover:border-blue-500/30 transition-colors">
                    <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Votes Cast</div>
                    <div className="text-5xl font-bold text-zinc-900 dark:text-zinc-50 mt-4">{stats.votesCount}</div>
                </Card>
                <Card className="hover:border-blue-500/30 transition-colors">
                    <div className="text-sm font-medium text-zinc-500 dark:text-zinc-400 uppercase tracking-wider">Candidates</div>
                    <div className="text-5xl font-bold text-zinc-900 dark:text-zinc-50 mt-4">{stats.candidatesCount}</div>
                </Card>
            </div>

            <div className="mt-8">
                <h3 className="text-xl font-semibold mb-6 text-zinc-900 dark:text-zinc-50">Live Results</h3>
                <LiveResults />
            </div>
        </div>
    );
}
