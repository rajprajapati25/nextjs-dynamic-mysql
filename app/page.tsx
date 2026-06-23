import Image from "next/image";
import Link from "next/link";
// Imported the requested Lucide icons
import { User, ShieldCheck } from 'lucide-react';

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center min-h-screen bg-zinc-50 font-sans dark:bg-zinc-950">
      <main className="flex flex-1 w-full max-w-4xl flex-col items-center justify-center py-20 px-8 sm:px-16 bg-white dark:bg-zinc-900 shadow-xl rounded-2xl my-8 border border-zinc-200/50 dark:border-zinc-800/50">
        
        {/* Header / Brand Logo */}
        <div className="flex flex-col items-center gap-4 mb-12 text-center">
          <Image
            className="dark:invert opacity-80"
            src="/next.svg"
            alt="Platform Logo"
            width={120}
            height={24}
            priority
          />
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-50 sm:text-4xl">
            Nextjs Dynamic with Xampp
          </h1>
          <p className="max-w-md text-sm text-zinc-500 dark:text-zinc-400">
            Welcome back. Please select your gateway...
          </p>
        </div>

        {/* Split Entry Options */}
        <div className="grid w-full gap-8 md:grid-cols-2">
          
          {/* User Access Card */}
          <div className="flex flex-col justify-between p-6 rounded-xl border border-blue-500/40 transition-all group">
            <div>
              {/* Replaced 'U' with User Icon */}
              <div className="w-10 h-10 rounded-lg bg-blue-500/10 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-4">
                <User size={20} />
              </div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                User Gateway
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                Access your personal dashboard, update account records, and manage settings.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href="/user/login"
                className="flex h-11 flex-1 items-center justify-center rounded-lg bg-zinc-900 px-4 text-sm font-medium text-white transition-colors hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200 text-center"
              >
                Log In
              </Link>
              <Link
                href="/user/signup"
                className="flex h-11 flex-1 items-center justify-center rounded-lg border border-zinc-200 bg-white px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:bg-zinc-800/80 text-center"
              >
                Create Account
              </Link>
            </div>
          </div>

          {/* Admin Access Card */}
          <div className="flex flex-col justify-between p-6 rounded-xl border border-amber-500/40 dark:hover:border-amber-500/40 transition-all group">
            <div>
              {/* Replaced 'A' with ShieldCheck Icon */}
              <div className="w-10 h-10 rounded-lg bg-amber-500/10 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-4">
                <ShieldCheck size={20} />
              </div>
              <h2 className="text-xl font-semibold text-zinc-900 dark:text-zinc-50 mb-2">
                Administrative Control
              </h2>
              <p className="text-sm text-zinc-500 dark:text-zinc-400 mb-6">
                System administration panel. Manage active directories, configure users, and view platform logs.
              </p>
            </div>

            <Link
              href="/admin/login"
              className="flex h-11 w-full items-center justify-center rounded-lg bg-amber-600 px-4 text-sm font-medium text-white transition-colors hover:bg-amber-500 dark:bg-amber-600 dark:hover:bg-amber-500 text-center"
              title="Access admin console"
            >
              Admin Console Login
            </Link>
          </div>

        </div>

      </main>
    </div>
  );
}