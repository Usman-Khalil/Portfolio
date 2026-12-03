import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Code2, Github, Trophy } from 'lucide-react';
import ActivityHeatmap from '@/components/ActivityHeatmap';
import {
  fetchCodeforcesStats,
  fetchGithubContributions,
  fetchLeetCodeStats,
} from '@/lib/dev-profile';

export const revalidate = 3600;

export const metadata: Metadata = {
  title: 'Developer Profile',
  description:
    'Usman Khalil’s DSA and competitive programming journey, platform statistics, and coding activity.',
};

function StatValue({ label, value }: { label: string; value: number | string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.03] p-4">
      <p className="text-2xl font-semibold text-white">{value}</p>
      <p className="mt-1 text-xs uppercase tracking-wider text-neutral-500">{label}</p>
    </div>
  );
}

function UnavailableStats({ profileUrl, platform }: { profileUrl: string; platform: string }) {
  return (
    <div className="rounded-xl border border-dashed border-white/15 bg-white/[0.02] p-5">
      <p className="text-sm text-neutral-300">
        {platform} stats are temporarily unavailable. The profile link is still available.
      </p>
      <a
        href={profileUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-3 inline-flex items-center gap-2 text-sm text-cyan-300 transition-colors hover:text-cyan-200"
      >
        Open profile <ArrowUpRight className="h-4 w-4" />
      </a>
    </div>
  );
}

export default async function DevProfilePage() {
  const year = new Date().getUTCFullYear();
  const [leetcode, codeforces, github] = await Promise.all([
    fetchLeetCodeStats(year),
    fetchCodeforcesStats(year),
    fetchGithubContributions(year),
  ]);
  const availableSolveCounts = [leetcode?.solved, codeforces?.solved].filter(
    (count): count is number => typeof count === 'number',
  );
  const combinedSolves = availableSolveCounts.reduce((sum, count) => sum + count, 0);

  return (
    <main className="min-h-screen bg-[#121212] px-5 py-8 text-white sm:px-8 md:py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm text-neutral-400 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to portfolio
        </Link>

        <header className="mt-12 max-w-3xl">
          <p className="text-xs font-medium uppercase tracking-[0.3em] text-cyan-300">
            Competitive programming
          </p>
          <h1 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
            My DSA Journey
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-300 sm:text-lg">
            I started my DSA journey in May 2026 and am currently focused on competitive programming.
            After completing trees, I&apos;m now learning graphs. I participated in ICPC 2026 and
            qualified for the regional round.
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {['Started May 2026', 'Trees completed · Graphs in progress', 'ICPC 2026 regional qualifier'].map(
              (milestone) => (
                <span
                  key={milestone}
                  className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs text-neutral-300"
                >
                  {milestone}
                </span>
              ),
            )}
          </div>
        </header>

        <section className="mt-12 grid gap-4 md:grid-cols-[1.1fr_2fr]" aria-labelledby="overview-heading">
          <div className="rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-950/50 to-neutral-900 p-6">
            <p className="text-sm text-neutral-400">Combined solved problems</p>
            <p className="mt-3 text-5xl font-semibold tracking-tight">
              {availableSolveCounts.length > 0 ? combinedSolves.toLocaleString() : '—'}
            </p>
            <h2 id="overview-heading" className="mt-2 text-sm font-medium text-cyan-200">
              {availableSolveCounts.length} platform{availableSolveCounts.length === 1 ? '' : 's'} reporting
            </h2>
            <p className="mt-4 text-xs leading-5 text-neutral-400">
              Sum of available accepted-problem counts; solving the same problem on multiple platforms
              can count more than once. GFG is excluded because the supplied profile has no coding
              statistics.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            <StatValue label="LeetCode solved" value={leetcode?.solved.toLocaleString() ?? '—'} />
            <StatValue label="Codeforces solved" value={codeforces?.solved.toLocaleString() ?? '—'} />
            <StatValue label="LeetCode rank" value={leetcode?.ranking?.toLocaleString() ?? '—'} />
            <StatValue label="Codeforces rating" value={codeforces?.rating?.toLocaleString() ?? '—'} />
            <StatValue label="Best Codeforces rating" value={codeforces?.maxRating?.toLocaleString() ?? '—'} />
            <StatValue label="GitHub contributions" value={github?.total.toLocaleString() ?? '—'} />
          </div>
        </section>

        <section className="mt-16" aria-labelledby="platforms-heading">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-neutral-500">Practice stats</p>
              <h2 id="platforms-heading" className="mt-2 text-2xl font-semibold sm:text-3xl">
                Coding platforms
              </h2>
            </div>
            <span className="hidden text-sm text-neutral-500 sm:block">Updated hourly</span>
          </div>

          <div className="grid gap-5 lg:grid-cols-2">
            <article className="rounded-2xl border border-white/10 bg-neutral-900/70 p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-amber-400/10 p-2.5 text-amber-300">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">LeetCode</h3>
                    <p className="text-xs text-neutral-500">usman-k</p>
                  </div>
                </div>
                <a
                  href="https://leetcode.com/u/usman-k/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open LeetCode profile"
                  className="rounded-full border border-white/10 p-2 text-neutral-400 transition-colors hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {leetcode ? (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <StatValue label="Solved" value={leetcode.solved.toLocaleString()} />
                    <StatValue label="Easy" value={leetcode.easy.toLocaleString()} />
                    <StatValue label="Medium" value={leetcode.medium.toLocaleString()} />
                    <StatValue label="Hard" value={leetcode.hard.toLocaleString()} />
                  </div>
                  <div className="mt-6">
                    <ActivityHeatmap activity={leetcode.activity} unit="submissions" year={year} />
                  </div>
                </>
              ) : (
                <UnavailableStats platform="LeetCode" profileUrl="https://leetcode.com/u/usman-k/" />
              )}
            </article>

            <article className="rounded-2xl border border-white/10 bg-neutral-900/70 p-5 sm:p-6">
              <div className="mb-5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-blue-400/10 p-2.5 text-blue-300">
                    <Trophy className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Codeforces</h3>
                    <p className="text-xs text-neutral-500">usmankhalil6868</p>
                  </div>
                </div>
                <a
                  href="https://codeforces.com/profile/usmankhalil6868"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Open Codeforces profile"
                  className="rounded-full border border-white/10 p-2 text-neutral-400 transition-colors hover:text-white"
                >
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {codeforces ? (
                <>
                  <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                    <StatValue label="Unique solved" value={codeforces.solved.toLocaleString()} />
                    <StatValue label="Current rating" value={codeforces.rating?.toLocaleString() ?? '—'} />
                    <StatValue label="Max rating" value={codeforces.maxRating?.toLocaleString() ?? '—'} />
                    <StatValue
                      label="Rank"
                      value={codeforces.rank ? codeforces.rank[0].toUpperCase() + codeforces.rank.slice(1) : '—'}
                    />
                  </div>
                  {codeforces.historyTruncated && (
                    <p className="mt-3 text-xs text-amber-300">
                      Solved count and heatmap use the latest 10,000 submissions.
                    </p>
                  )}
                  <div className="mt-6">
                    <ActivityHeatmap activity={codeforces.activity} unit="submissions" year={year} />
                  </div>
                </>
              ) : (
                <UnavailableStats
                  platform="Codeforces"
                  profileUrl="https://codeforces.com/profile/usmankhalil6868"
                />
              )}
            </article>

            <article className="rounded-2xl border border-white/10 bg-neutral-900/70 p-5 sm:p-6 lg:col-span-2">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="rounded-xl bg-green-400/10 p-2.5 text-green-300">
                    <Code2 className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-semibold">GeeksforGeeks</h3>
                    <p className="text-xs text-neutral-500">usmankha7y0u</p>
                  </div>
                </div>
                <a
                  href="https://www.geeksforgeeks.org/profile/usmankha7y0u"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:text-white"
                >
                  Open profile <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <p className="mt-4 text-sm leading-6 text-neutral-400">
                The supplied profile doesn&apos;t expose coding-practice totals or activity history, so
                no solve count or heatmap is shown for now.
              </p>
            </article>
          </div>
        </section>

        <section className="mt-16 rounded-2xl border border-white/10 bg-neutral-900/70 p-5 sm:p-7" aria-labelledby="github-heading">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="rounded-xl bg-white/10 p-2.5 text-white">
                <Github className="h-5 w-5" />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-neutral-500">Open source activity</p>
                <h2 id="github-heading" className="mt-1 text-xl font-semibold">
                  GitHub contributions
                </h2>
              </div>
            </div>
            <a
              href="https://github.com/Usman-Khalil"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:text-white"
            >
              Open GitHub <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
          {github ? (
            <ActivityHeatmap activity={github.activity} unit="contributions" year={year} />
          ) : (
            <UnavailableStats
              platform="GitHub contributions"
              profileUrl="https://github.com/Usman-Khalil"
            />
          )}
        </section>

        <footer className="mt-12 border-t border-white/10 pt-6 text-center text-xs text-neutral-500">
          Public platform statistics refresh hourly. Activity calendars count submissions or
          contributions, not unique problems solved.
        </footer>
      </div>
    </main>
  );
}
