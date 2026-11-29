import { ArrowLeft, BookOpen } from 'lucide-react';
import { LandingFooter } from '../../components/landing/LandingFooter';
import { AppLink } from '../../lib/navigation';

export function BlogNotFoundPage() {
  return (
    <div className="flex min-h-[calc(100dvh-var(--workspace-header-height))] flex-col justify-between bg-[#F3F6F4] text-[#15241D] dark:bg-[#0B1310] dark:text-[#E9F2EE]">
      <main className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00B386]/30 bg-[#00B386]/10 text-[#00B386] dark:border-[#00D09C]/30 dark:bg-[#00D09C]/10 dark:text-[#00D09C]">
          <BookOpen className="h-7 w-7" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-3xl font-black tracking-tight text-[#15241D] dark:text-white">
          Article Not Found
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#5B7066] sm:text-base dark:text-[#9AB0A5]">
          The blog article you requested does not exist or has not been published. Explore our
          latest stock market education guides instead.
        </p>
        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <AppLink
            href="/blog"
            className="inline-flex items-center gap-2 rounded-xl bg-[#00D09C] px-5 py-3 text-sm font-extrabold text-[#04261C] hover:bg-[#00B386]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Browse All Blog Articles</span>
          </AppLink>
          <AppLink
            href="/"
            className="inline-flex items-center rounded-xl border border-[#CFDCD5] bg-white px-5 py-3 text-sm font-bold text-[#15241D] hover:border-[#00B386] dark:border-[#20332A] dark:bg-[#111C17] dark:text-[#E9F2EE] dark:hover:border-[#00D09C]"
          >
            Return to Tradedia Home
          </AppLink>
        </div>
      </main>
      <LandingFooter />
    </div>
  );
}
