import { Card } from "@/components/ui/shared";
import db from "@/lib/db";
import VoterForm from "./voter-form";
import { DeleteVoterButton } from "./delete-button";

export default async function VotersPage() {
    const voters = await db.voter.findMany({
        orderBy: { voterId: 'asc' },
    });

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Voter Management</h2>
                <p className="text-zinc-500 dark:text-zinc-400">Manage access credentials for eligible voters.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-6">
                    <Card className="sticky top-8">
                        <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                            <span className="w-1 h-6 bg-blue-500 rounded-full" /> Add New Voter
                        </h3>
                        <VoterForm />
                    </Card>
                </div>

                <div className="lg:col-span-8">
                    <Card className="h-full">
                        <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-50 flex items-center justify-between">
                            <span>Registered Voters</span>
                            <span className="text-sm font-normal text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">{voters.length} Total</span>
                        </h3>

                        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {voters.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-zinc-400 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                                    <p>No voters registered yet.</p>
                                </div>
                            ) : (
                                voters.map((voter) => (
                                    <div key={voter.id} className="group flex items-center justify-between p-4 rounded-xl bg-zinc-50/50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800 hover:border-blue-500/30 transition-all duration-200">
                                        <div>
                                            <div className="font-semibold text-zinc-900 dark:text-zinc-100 text-lg">{voter.voterId}</div>
                                            {voter.name && <div className="text-sm text-zinc-500">{voter.name}</div>}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <span className={`text-xs font-medium px-3 py-1.5 rounded-full border ${voter.hasVoted
                                                    ? 'bg-emerald-500/10 text-emerald-600 border-emerald-500/20 dark:text-emerald-400'
                                                    : 'bg-amber-500/10 text-amber-600 border-amber-500/20 dark:text-amber-400'
                                                }`}>
                                                {voter.hasVoted ? '• Has Voted' : '• Pending'}
                                            </span>
                                            <DeleteVoterButton id={voter.id} />
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                    </Card>
                </div>
            </div>
        </div>
    );
}
