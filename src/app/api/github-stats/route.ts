import { NextResponse } from "next/server";

const GITHUB_USER = "pontesneto2";

type GithubUser = {
  created_at: string;
};

type GithubRepo = {
  stargazers_count: number;
  fork: boolean;
};

type ContributionDay = { date: string; count: number };

const WEEKS = 26;

/** Daily counts for the last 26 weeks (Sunday-aligned, so each 7 days is one heatmap column). */
function recentDays(contributions: ContributionDay[]): ContributionDay[] {
  const today = new Date();
  const start = new Date(today);
  start.setUTCDate(today.getUTCDate() - today.getUTCDay() - (WEEKS - 1) * 7);
  const from = start.toISOString().slice(0, 10);
  const to = today.toISOString().slice(0, 10);

  return contributions
    .filter((d) => d.date >= from && d.date <= to)
    .sort((a, b) => a.date.localeCompare(b.date))
    .map(({ date, count }) => ({ date, count }));
}

export async function GET() {
  const token = process.env.GITHUB_TOKEN;
  const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
  if (token) headers.Authorization = `Bearer ${token}`;

  const currentYear = new Date().getFullYear();

  try {
    const [userRes, reposRes, contribRes] = await Promise.all([
      fetch(`https://api.github.com/users/${GITHUB_USER}`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://api.github.com/users/${GITHUB_USER}/repos?per_page=100&sort=updated`, {
        headers,
        next: { revalidate: 3600 },
      }),
      fetch(`https://github-contributions-api.jogruber.de/v4/${GITHUB_USER}?y=all`, {
        next: { revalidate: 3600 },
      }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      return NextResponse.json({ error: "GitHub API unavailable" }, { status: 502 });
    }

    const user = (await userRes.json()) as GithubUser;
    const repos = (await reposRes.json()) as GithubRepo[];
    const ownRepos = repos.filter((r) => !r.fork);
    const totalStars = ownRepos.reduce((sum, r) => sum + r.stargazers_count, 0);
    const joinYear = new Date(user.created_at).getFullYear();

    let contributionsThisYear = 0;
    let days: ContributionDay[] = [];
    if (contribRes.ok) {
      const contribData = (await contribRes.json()) as {
        total?: Record<string, number>;
        contributions?: ContributionDay[];
      };
      contributionsThisYear = contribData.total?.[currentYear] ?? 0;
      days = recentDays(contribData.contributions ?? []);
    }

    return NextResponse.json(
      { joinYear, totalStars, contributionsThisYear, recentDays: days },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  } catch {
    return NextResponse.json({ error: "GitHub API unavailable" }, { status: 502 });
  }
}
