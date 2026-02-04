import db from "@/lib/db";
import { getSession } from "@/lib/auth";
import { redirect } from "next/navigation";
import VotingInterface from "./voting-interface";

export default async function VotePage() {
    const session = await getSession();
    if (!session || session.role !== 'VOTER') {
        redirect('/login');
    }

    // Check if already voted
    const voter = await db.voter.findUnique({
        where: { id: session.userId as string },
    });

    if (voter?.hasVoted) {
        redirect('/vote/success'); // Or show a specific message here
    }

    const candidates = await db.candidate.findMany({
        orderBy: { name: 'asc' },
    });

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 flex items-center justify-center">
            <div className="w-full max-w-2xl space-y-8">
                <div className="text-center space-y-2">
                    <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Cast Your Vote
                    </h1>
                    <p className="text-zinc-500 dark:text-zinc-400">
                        Select your preferred candidate securely. You can only vote once.
                    </p>
                </div>

                <VotingInterface candidates={candidates} />
            </div>
        </div>
    );
}
