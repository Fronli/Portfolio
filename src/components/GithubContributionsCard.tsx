import { useEffect, useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import type { PortfolioData } from '../types/portfolio';

interface GithubContributionsCardProps {
  github: PortfolioData['github'];
}

type ContributionLevel = 0 | 1 | 2 | 3 | 4;

interface ContributionDay {
  date: string;
  count: number;
  level: ContributionLevel;
}

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

// Authentic GitHub Dark Default green contribution palette
const GITHUB_GREEN_LEVELS: Record<ContributionLevel, string> = {
  0: '#161b22',
  1: '#0e4429',
  2: '#006d32',
  3: '#26a641',
  4: '#39d353',
};

// Real snapshot of Fronli's active contribution dates so initial/offline render is accurate (zero fake random blocks)
const FRONLI_SNAPSHOT_ACTIVE: Record<string, { count: number; level: ContributionLevel }> = {
  '2026-01-15': { count: 1, level: 1 },
  '2026-01-25': { count: 1, level: 1 },
  '2026-01-26': { count: 2, level: 2 },
  '2026-01-27': { count: 2, level: 2 },
  '2026-03-30': { count: 2, level: 2 },
  '2026-04-02': { count: 2, level: 2 },
  '2026-04-03': { count: 2, level: 2 },
  '2026-04-06': { count: 8, level: 4 },
  '2026-04-08': { count: 2, level: 2 },
  '2026-04-11': { count: 6, level: 4 },
  '2026-04-12': { count: 8, level: 4 },
  '2026-04-13': { count: 2, level: 2 },
  '2026-04-14': { count: 4, level: 3 },
  '2026-04-15': { count: 4, level: 3 },
  '2026-04-22': { count: 4, level: 3 },
  '2026-04-26': { count: 4, level: 3 },
  '2026-04-28': { count: 3, level: 2 },
  '2026-05-15': { count: 2, level: 2 },
  '2026-05-22': { count: 2, level: 2 },
  '2026-08-22': { count: 4, level: 3 },
  '2026-08-28': { count: 2, level: 2 },
  '2026-09-06': { count: 4, level: 3 },
  '2026-09-16': { count: 1, level: 1 },
  '2026-09-17': { count: 1, level: 1 },
  '2026-10-08': { count: 2, level: 2 },
  '2026-10-16': { count: 2, level: 2 },
  '2026-11-07': { count: 1, level: 1 },
  '2026-11-10': { count: 2, level: 2 },
  '2026-11-11': { count: 3, level: 2 },
  '2026-11-16': { count: 1, level: 1 },
  '2026-11-17': { count: 1, level: 1 },
  '2026-11-22': { count: 1, level: 1 },
  '2026-11-23': { count: 1, level: 1 },
  '2026-11-25': { count: 1, level: 1 },
  '2026-11-26': { count: 2, level: 2 },
  '2026-11-28': { count: 3, level: 2 },
  '2026-11-29': { count: 2, level: 2 },
  '2026-12-01': { count: 1, level: 1 },
  '2026-12-02': { count: 2, level: 2 },
  '2026-12-08': { count: 6, level: 4 },
  '2026-12-14': { count: 1, level: 1 },
};

function buildSnapshotDays(): ContributionDay[] {
  const start = new Date('2025-12-14T00:00:00Z');
  const end = new Date('2026-12-14T00:00:00Z');
  const days: ContributionDay[] = [];

  for (let cur = new Date(start); cur <= end; cur.setUTCDate(cur.getUTCDate() + 1)) {
    const iso = cur.toISOString().slice(0, 10);
    const active = FRONLI_SNAPSHOT_ACTIVE[iso];
    days.push({
      date: iso,
      count: active?.count ?? 0,
      level: active?.level ?? 0,
    });
  }

  return days;
}

function formatContributionTooltip(day: ContributionDay): string {
  const parsed = new Date(`${day.date}T00:00:00Z`);
  const monthName = MONTHS[parsed.getUTCMonth()];
  const dayNum = parsed.getUTCDate();
  const year = parsed.getUTCFullYear();
  const prefix =
    day.count === 0
      ? 'No contributions'
      : day.count === 1
        ? '1 contribution'
        : `${day.count} contributions`;
  return `${prefix} on ${monthName} ${dayNum}, ${year}`;
}

export function GithubContributionsCard({ github }: GithubContributionsCardProps) {
  const initialDays = useMemo(() => buildSnapshotDays(), []);
  const [days, setDays] = useState<ContributionDay[]>(initialDays);
  const [totalContributions, setTotalContributions] = useState<number>(105);
  const [hoveredDay, setHoveredDay] = useState<ContributionDay | null>(null);

  useEffect(() => {
    if (!github.username || !github.contributionsApiUrl) return;

    const controller = new AbortController();
    fetch(
      `${github.contributionsApiUrl}/${encodeURIComponent(github.username)}?y=last`,
      { signal: controller.signal }
    )
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('Fetch failed'))))
      .then(
        (payload: {
          total?: { lastYear?: number };
          contributions?: Array<{ date: string; count: number; level: number }>;
        }) => {
          if (payload.contributions && payload.contributions.length > 0) {
            const normalized: ContributionDay[] = payload.contributions.map((c) => ({
              date: c.date,
              count: c.count,
              level: Math.min(4, Math.max(0, c.level)) as ContributionLevel,
            }));
            setDays(normalized);
            if (typeof payload.total?.lastYear === 'number') {
              setTotalContributions(payload.total.lastYear);
            } else {
              setTotalContributions(normalized.reduce((acc, item) => acc + item.count, 0));
            }
          }
        }
      )
      .catch(() => {
        // Keep accurate snapshot data silently on offline/network errors
      });

    return () => controller.abort();
  }, [github.username]);

  // Group strictly into Sunday (row 0) -> Saturday (row 6) calendar weeks (53 columns)
  const weeks = useMemo(() => {
    const columns: Array<Array<ContributionDay | null>> = [];
    let currentWeek: Array<ContributionDay | null> = [null, null, null, null, null, null, null];

    days.forEach((day, index) => {
      const dow = new Date(`${day.date}T00:00:00Z`).getUTCDay(); // 0 = Sun .. 6 = Sat
      if (dow === 0 && index > 0) {
        columns.push(currentWeek);
        currentWeek = [null, null, null, null, null, null, null];
      }
      currentWeek[dow] = day;
    });

    if (currentWeek.some((slot) => slot !== null)) {
      columns.push(currentWeek);
    }

    return columns;
  }, [days]);

  // Position month labels directly above the week column where each month begins
  const monthMarkers = useMemo(() => {
    const markers: Array<{ colIndex: number; label: string }> = [];
    let lastMonth = -1;

    weeks.forEach((week, colIndex) => {
      const firstDayInWeek = week.find((d): d is ContributionDay => d !== null);
      if (!firstDayInWeek) return;

      const month = new Date(`${firstDayInWeek.date}T00:00:00Z`).getUTCMonth();
      if (month !== lastMonth) {
        const prevMarker = markers[markers.length - 1];
        if (!prevMarker || colIndex - prevMarker.colIndex >= 2) {
          markers.push({ colIndex, label: MONTHS[month] });
        }
        lastMonth = month;
      }
    });

    return markers;
  }, [weeks]);

  const markerByCol = useMemo(() => {
    const map = new Map<number, string>();
    monthMarkers.forEach((m) => map.set(m.colIndex, m.label));
    return map;
  }, [monthMarkers]);

  return (
    <section className="bento-card p-5 sm:p-6" aria-label="GitHub Contributions">
      {/* Top Header matching GitHub's "X contributions in the last year" */}
      <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3 px-0.5">
        <h3 className="text-[15px] sm:text-base font-normal text-[#e6edf3] tracking-[-0.01em]">
          {totalContributions} contributions in the last year
        </h3>

        <a
          href={github.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-1 text-xs text-[#8b949e] hover:text-[#e6edf3] transition-colors duration-200"
        >
          <span>@{github.username}</span>
          <ArrowUpRight
            className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            strokeWidth={1.5}
          />
        </a>
      </div>

      {/* Authentic GitHub Dark Bordered Graph Container */}
      <div className="rounded-md border border-[#30363d] bg-[#0d1117] px-4 sm:px-5 pt-4 pb-3.5">
        <div className="overflow-x-auto pb-1">
          <div className="inline-block min-w-full">
            {/* Month Labels Row aligned with Week Columns */}
            <div className="flex items-center mb-1.5">
              {/* Left spacer matching weekday label width */}
              <div className="w-8 shrink-0" aria-hidden="true" />
              <div
                className="grid flex-1 gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 1fr))`,
                }}
              >
                {weeks.map((_, colIdx) => {
                  const label = markerByCol.get(colIdx);
                  return (
                    <div key={colIdx} className="relative h-4">
                      {label && (
                        <span className="absolute left-0 top-0 text-[12px] leading-none text-[#e6edf3] whitespace-nowrap select-none">
                          {label}
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Weekday Labels (Mon, Wed, Fri) + 53x7 Contribution Grid */}
            <div className="flex items-stretch">
              {/* Left Weekday Column */}
              <div
                className="w-8 shrink-0 grid grid-rows-7 gap-[3px] pr-2 text-[12px] text-[#e6edf3] select-none"
                aria-hidden="true"
              >
                <span className="flex items-center leading-none" />
                <span className="flex items-center leading-none">Mon</span>
                <span className="flex items-center leading-none" />
                <span className="flex items-center leading-none">Wed</span>
                <span className="flex items-center leading-none" />
                <span className="flex items-center leading-none">Fri</span>
                <span className="flex items-center leading-none" />
              </div>

              {/* 53 Week Columns */}
              <div
                className="grid flex-1 gap-[3px]"
                style={{
                  gridTemplateColumns: `repeat(${weeks.length}, minmax(11px, 1fr))`,
                }}
              >
                {weeks.map((week, wIdx) => (
                  <div key={wIdx} className="grid grid-rows-7 gap-[3px]">
                    {week.map((day, dIdx) => {
                      if (!day) {
                        return (
                          <span
                            key={`empty-${wIdx}-${dIdx}`}
                            className="aspect-square w-full"
                            aria-hidden="true"
                          />
                        );
                      }

                      const tooltip = formatContributionTooltip(day);
                      return (
                        <button
                          key={day.date}
                          type="button"
                          title={tooltip}
                          onMouseEnter={() => setHoveredDay(day)}
                          onMouseLeave={() => setHoveredDay(null)}
                          onFocus={() => setHoveredDay(day)}
                          onBlur={() => setHoveredDay(null)}
                          style={{ backgroundColor: GITHUB_GREEN_LEVELS[day.level] }}
                          className="aspect-square w-full rounded-[2.5px] outline-1 -outline-offset-1 outline-white/[0.04] transition-transform duration-150 ease-out hover:scale-125 focus:outline-none focus:ring-1 focus:ring-[#39d353]"
                          aria-label={tooltip}
                        />
                      );
                    })}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer Row inside Graph Box: "Learn how we count contributions" + "Less [...] More" */}
        <div className="mt-2.5 flex flex-wrap items-center justify-between gap-3 sm:pl-8 text-[12px] text-[#8b949e]">
          <span className="truncate">
            {hoveredDay ? (
              <span className="text-[#e6edf3]">{formatContributionTooltip(hoveredDay)}</span>
            ) : github.contributionsDocsUrl ? (
              <a
                href={github.contributionsDocsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:text-[#58a6ff] transition-colors duration-150"
              >
                Learn how we count contributions
              </a>
            ) : null}
          </span>

          <div className="flex items-center gap-1.5 shrink-0 select-none">
            <span>Less</span>
            <div className="flex items-center gap-[3px]">
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  style={{ backgroundColor: GITHUB_GREEN_LEVELS[lvl] }}
                  className="w-[11px] h-[11px] rounded-[2.5px] outline-1 -outline-offset-1 outline-white/[0.04]"
                />
              ))}
            </div>
            <span>More</span>
          </div>
        </div>
      </div>
    </section>
  );
}
