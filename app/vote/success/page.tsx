import { Button, Card } from "@/components/ui/shared";
import Link from "next/link";

export default function VoteSuccessPage() {
    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 flex items-center justify-center">
            <Card className="max-w-md w-full text-center space-y-6 p-12!">
                <div className="w-20 h-20 bg-green-500/10 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-10 h-10">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                </div>

                <h1 className="text-3xl font-bold text-zinc-900 dark:text-zinc-100">Vote Recorded!</h1>
                <p className="text-zinc-500 dark:text-zinc-400 text-lg">
                    Thank you for participating. Your vote has been securely submitted.
                </p>

                <div className="pt-4">
                    <form action="/api/auth/logout" method="POST">
                        <Button type="submit" className="w-full bg-zinc-900 dark:bg-zinc-100 dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-zinc-200">
                            Sign Out
                        </Button>
                    </form>
                </div>
            </Card>
        </div>
    );
}
