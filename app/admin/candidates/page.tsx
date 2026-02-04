import { Card } from "@/components/ui/shared";
import db from "@/lib/db";
import CandidateForm from "./candidate-form";
import { DeleteCandidateButton } from "./delete-button";

export default async function CandidatesPage() {
    const candidates = await db.candidate.findMany({
        orderBy: { name: 'asc' },
        include: {
            _count: {
                select: { votes: true }
            }
        }
    });

    return (
        <div className="space-y-8 animate-fade-in">
            <div>
                <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50">Candidates</h2>
                <p className="text-zinc-500 dark:text-zinc-400">Manage election candidates and view their current standing.</p>
            </div>

            <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-4 space-y-6">
                    <Card className="sticky top-8">
                        <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-50 flex items-center gap-2">
                            <span className="w-1 h-6 bg-purple-500 rounded-full" /> Add Candidate
                        </h3>
                        <CandidateForm />
                    </Card>
                </div>

                <div className="lg:col-span-8">
                    <Card className="h-full">
                        <h3 className="text-lg font-semibold mb-6 text-zinc-900 dark:text-zinc-50 flex items-center justify-between">
                            <span>Candidate List</span>
                            <span className="text-sm font-normal text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1 rounded-full">{candidates.length} Total</span>
                        </h3>

                        <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
                            {candidates.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-zinc-400 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-xl">
                                    <p>No candidates registered yet.</p>
                                </div>
                            ) : (
                                candidates.map((candidate) => (
                                    <div key={candidate.id} className="group flex items-center justify-between p-4 rounded-xl bg-zinc-50/50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800 hover:border-purple-500/30 transition-all duration-200">
                                        <div>
                                            <div className="font-semibold text-zinc-900 dark:text-zinc-100 text-lg">{candidate.name}</div>
                                            {candidate.party && <div className="text-sm text-zinc-500">{candidate.party}</div>}
                                        </div>
                                        <div className="flex items-center gap-4">
                                            <div className="flex flex-col items-end">
                                                <span className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
                                                    {candidate._count.votes}
                                                </span>
                                                <span className="text-[10px] text-zinc-400 uppercase tracking-widest">Votes</span>
                                            </div>
                                            <div className="h-8 w-[1px] bg-zinc-200 dark:bg-zinc-700 mx-2"></div>
                                            <DeleteCandidateButton id={candidate.id} />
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
