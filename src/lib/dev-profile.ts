import { unstable_cache } from 'next/cache';

export interface ActivityEntry {
  date: string;
  count: number;
}

export interface LeetCodeStats {
  solved: number;
  easy: number;
  medium: number;
  hard: number;
  ranking?: number;
  activeDays: number;
  activity: ActivityEntry[];
}

export interface CodeforcesStats {
  solved: number;
  rating?: number;
  maxRating?: number;
  rank?: string;
  historyTruncated: boolean;
  activity: ActivityEntry[];
}

export interface GithubContributionStats {
  total: number;
  activity: ActivityEntry[];
}

interface LeetCodeResponse {
  data?: {
    matchedUser?: {
      username: string;
      profile?: {
        ranking?: number;
      };
      submitStats?: {
        acSubmissionNum?: Array<{
          difficulty: string;
          count: number;
        }>;
      };
      userCalendar?: {
        totalActiveDays?: number;
        submissionCalendar?: string;
      };
    } | null;
  };
  errors?: Array<{ message?: string }>;
}

interface CodeforcesResponse<T> {
  status?: string;
  comment?: string;
  result?: T;
}

interface CodeforcesUser {
  handle: string;
  rating?: number;
  maxRating?: number;
  rank?: string;
}

interface CodeforcesSubmission {
  creationTimeSeconds?: number;
  verdict?: string;
  problem?: {
    contestId?: number;
    index?: string;
  };
}

interface GithubContributionResponse {
  total?: Record<string, number>;
  contributions?: Array<{
    date: string;
    count: number;
  }>;
}

const CODEFORCES_SUBMISSION_LIMIT = 10000;

function errorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Unknown error';
}

function parseLeetCodeActivity(serialized: string, year: number): ActivityEntry[] {
  const parsed: unknown = JSON.parse(serialized);
  if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
    throw new Error('LeetCode returned an invalid submission calendar.');
  }

  return Object.entries(parsed as Record<string, unknown>)
    .map(([timestamp, value]) => {
      const date = new Date(Number(timestamp) * 1000).toISOString().slice(0, 10);
      return {
        date,
        count: typeof value === 'number' ? value : Number.NaN,
      };
    })
    .filter((entry) => entry.date.startsWith(`${year}-`) && Number.isFinite(entry.count));
}

const getCachedLeetCodeStats = unstable_cache(
  async (year: number): Promise<LeetCodeStats> => {
    const query = `query {
      matchedUser(username: "usman-k") {
        username
        profile { ranking }
        submitStats {
          acSubmissionNum { difficulty count }
        }
        userCalendar(year: ${year}) {
          totalActiveDays
          submissionCalendar
        }
      }
    }`;

    const response = await fetch('https://leetcode.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Referer: 'https://leetcode.com',
      },
      body: JSON.stringify({ query }),
    });

    if (!response.ok) {
      throw new Error(`LeetCode returned HTTP ${response.status}.`);
    }

    const payload = (await response.json()) as LeetCodeResponse;
    const user = payload.data?.matchedUser;
    if (!user) {
      const details = payload.errors?.map((error) => error.message).filter(Boolean).join('; ');
      throw new Error(details || 'LeetCode profile data was not returned.');
    }

    const counts = user.submitStats?.acSubmissionNum;
    const solved = counts?.find((item) => item.difficulty === 'All')?.count;
    const easy = counts?.find((item) => item.difficulty === 'Easy')?.count;
    const medium = counts?.find((item) => item.difficulty === 'Medium')?.count;
    const hard = counts?.find((item) => item.difficulty === 'Hard')?.count;
    const calendar = user.userCalendar?.submissionCalendar;

    if (
      typeof solved !== 'number' ||
      typeof easy !== 'number' ||
      typeof medium !== 'number' ||
      typeof hard !== 'number' ||
      typeof calendar !== 'string'
    ) {
      throw new Error('LeetCode returned incomplete profile statistics.');
    }

    return {
      solved,
      easy,
      medium,
      hard,
      ranking: user.profile?.ranking,
      activeDays: user.userCalendar?.totalActiveDays ?? 0,
      activity: parseLeetCodeActivity(calendar, year),
    };
  },
  ['dev-profile-leetcode-usman-k'],
  { revalidate: 3600 },
);

export async function fetchLeetCodeStats(year: number): Promise<LeetCodeStats | null> {
  try {
    return await getCachedLeetCodeStats(year);
  } catch (error) {
    console.error(`Unable to load LeetCode statistics: ${errorMessage(error)}`);
    return null;
  }
}

export async function fetchCodeforcesStats(year: number): Promise<CodeforcesStats | null> {
  try {
    const [profileResponse, submissionsResponse] = await Promise.all([
      fetch('https://codeforces.com/api/user.info?handles=usmankhalil6868', {
        next: { revalidate: 3600 },
      }),
      fetch(
        `https://codeforces.com/api/user.status?handle=usmankhalil6868&count=${CODEFORCES_SUBMISSION_LIMIT}`,
        { next: { revalidate: 3600 } },
      ),
    ]);

    if (!profileResponse.ok || !submissionsResponse.ok) {
      throw new Error(
        `Codeforces returned HTTP ${profileResponse.status}/${submissionsResponse.status}.`,
      );
    }

    const profilePayload = (await profileResponse.json()) as CodeforcesResponse<CodeforcesUser[]>;
    const submissionsPayload = (await submissionsResponse.json()) as CodeforcesResponse<
      CodeforcesSubmission[]
    >;

    if (
      profilePayload.status !== 'OK' ||
      submissionsPayload.status !== 'OK' ||
      !profilePayload.result?.[0] ||
      !Array.isArray(submissionsPayload.result)
    ) {
      throw new Error(
        profilePayload.comment ||
          submissionsPayload.comment ||
          'Codeforces profile data was incomplete.',
      );
    }

    const user = profilePayload.result[0];
    const solvedProblems = new Set<string>();
    const activityByDate = new Map<string, number>();

    for (const submission of submissionsPayload.result) {
      const timestamp = submission.creationTimeSeconds;
      if (typeof timestamp !== 'number') continue;

      const date = new Date(timestamp * 1000).toISOString().slice(0, 10);
      if (date.startsWith(`${year}-`)) {
        activityByDate.set(date, (activityByDate.get(date) ?? 0) + 1);
      }

      const problem = submission.problem;
      if (
        submission.verdict === 'OK' &&
        typeof problem?.contestId === 'number' &&
        typeof problem.index === 'string'
      ) {
        solvedProblems.add(`${problem.contestId}-${problem.index}`);
      }
    }

    return {
      solved: solvedProblems.size,
      rating: user.rating,
      maxRating: user.maxRating,
      rank: user.rank,
      historyTruncated: submissionsPayload.result.length >= CODEFORCES_SUBMISSION_LIMIT,
      activity: Array.from(activityByDate, ([date, count]) => ({ date, count })),
    };
  } catch (error) {
    console.error(`Unable to load Codeforces statistics: ${errorMessage(error)}`);
    return null;
  }
}

export async function fetchGithubContributions(
  year: number,
): Promise<GithubContributionStats | null> {
  try {
    const response = await fetch(
      `https://github-contributions-api.jogruber.de/v4/Usman-Khalil?y=${year}`,
      { next: { revalidate: 3600 } },
    );

    if (!response.ok) {
      throw new Error(`GitHub contributions returned HTTP ${response.status}.`);
    }

    const payload = (await response.json()) as GithubContributionResponse;
    if (!Array.isArray(payload.contributions)) {
      throw new Error('GitHub contribution calendar was incomplete.');
    }

    const activity = payload.contributions.filter(
      (entry) =>
        typeof entry.date === 'string' &&
        typeof entry.count === 'number' &&
        Number.isFinite(entry.count),
    );
    const totalFromApi = payload.total?.[String(year)];
    const total =
      typeof totalFromApi === 'number'
        ? totalFromApi
        : activity.reduce((sum, entry) => sum + entry.count, 0);

    return { total, activity };
  } catch (error) {
    console.error(`Unable to load GitHub contributions: ${errorMessage(error)}`);
    return null;
  }
}
