import Link from "next/link";
import { Card } from "@/components/ui/shared";

export default function Home() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden bg-zinc-50 dark:bg-black selection:bg-indigo-500/30">

      {/* Dynamic Grid Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <div className="absolute left-0 right-0 top-0 -z-10 m-auto h-[310px] w-[310px] rounded-full bg-indigo-500 opacity-20 blur-[100px]"></div>
        <div className="absolute right-0 bottom-0 -z-10 h-[310px] w-[310px] rounded-full bg-emerald-500 opacity-20 blur-[100px]"></div>
      </div>

      <div className="z-10 container mx-auto px-4 text-center md:pb-20">
        <div className="animate-fade-in-up space-y-8">
          <div className="inline-flex items-center rounded-full border border-indigo-500/30 bg-indigo-500/10 px-3 py-1 text-sm font-medium text-indigo-600 dark:text-indigo-400 backdrop-blur-md mb-4">
            <span className="flex h-2 w-2 rounded-full bg-indigo-500 mr-2 animate-pulse"></span>
            Voting System v2.0 Live
          </div>

          <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight text-zinc-900 dark:text-white">
            Future of <br className="hidden md:block" />
            <span className="relative inline-block">
              <span className="absolute -inset-1 rounded-lg bg-linear-to-r from-blue-600 to-purple-600 blur-2xl opacity-30"></span>
              <span className="relative bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                Digital Democracy
              </span>
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-xl text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Secure, transparent, and real-time voting platform designed for the modern era. Experience the power of live results.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mt-12">
            <Link href="/login" className="group relative w-full sm:w-auto">
              <div className="absolute -inset-0.5 rounded-2xl bg-linear-to-r from-emerald-500 to-teal-500 opacity-75 blur-sm transition duration-200 group-hover:opacity-100"></div>
              <div className="relative flex h-full items-center justify-center rounded-2xl bg-white dark:bg-zinc-900 px-8 py-6 leading-none shadow-sm dark:shadow-none transition duration-200 hover:bg-zinc-50 dark:hover:bg-zinc-800/80">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-zinc-900 dark:text-white text-lg">Voter Login</div>
                    <div className="text-sm text-zinc-500 font-medium">Cast your vote</div>
                  </div>
                </div>
              </div>
            </Link>

            <Link href="/admin/login" className="group relative w-full sm:w-auto">
              <div className="absolute -inset-0.5 rounded-2xl bg-linear-to-r from-blue-600 to-purple-600 opacity-50 blur-sm transition duration-200 group-hover:opacity-100"></div>
              <div className="relative flex h-full items-center justify-center rounded-2xl bg-white/80 dark:bg-black/80 backdrop-blur-xl px-8 py-6 leading-none transition duration-200 hover:bg-white dark:hover:bg-black">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-blue-500/10 rounded-lg text-blue-600">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6a7.5 7.5 0 1 0 7.5 7.5h-7.5V6Z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 10.5H21A7.5 7.5 0 0 0 13.5 3v7.5Z" />
                    </svg>
                  </div>
                  <div className="text-left">
                    <div className="font-bold text-zinc-900 dark:text-white text-lg">Admin Portal</div>
                    <div className="text-sm text-zinc-500 font-medium">Manage election</div>
                  </div>
                </div>
              </div>
            </Link>
          </div>
        </div>

        {/* Floating Abstract Cards Animation */}
        <div className="absolute top-1/2 left-10 -translate-y-1/2 -z-10 hidden xl:block animate-pulse-subtle opacity-50">
          <div className="w-64 h-80 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 rotate-[-6deg] p-6 shadow-2xl">
            <div className="h-4 w-32 bg-zinc-200 dark:bg-zinc-800 rounded mb-4"></div>
            <div className="space-y-3">
              <div className="h-10 w-full bg-blue-500/10 rounded-lg"></div>
              <div className="h-10 w-full bg-zinc-200/50 dark:bg-zinc-800/50 rounded-lg"></div>
              <div className="h-10 w-full bg-zinc-200/50 dark:bg-zinc-800/50 rounded-lg"></div>
            </div>
          </div>
        </div>
        <div className="absolute top-1/2 right-10 -translate-y-1/2 -z-10 hidden xl:block animate-pulse-subtle opacity-50" style={{ animationDelay: '1s' }}>
          <div className="w-64 h-40 bg-zinc-100 dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 rotate-[6deg] p-6 shadow-2xl flex flex-col justify-center items-center text-center">
            <div className="text-4xl font-bold bg-linear-to-r from-emerald-500 to-teal-500 bg-clip-text text-transparent">Live</div>
            <div className="text-sm text-zinc-500">Real-time Updates</div>
          </div>
        </div>

      </div>

      <div className="absolute bottom-6 text-zinc-500 text-xs tracking-widest uppercase">
        Designed for Excellence
      </div>
    </div>
  );
}
