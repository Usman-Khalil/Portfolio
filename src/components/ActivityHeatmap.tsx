import type { ActivityEntry } from '@/lib/dev-profile';

interface ActivityHeatmapProps {
  activity: ActivityEntry[];
  unit: string;
  year: number;
}

function getActivityLevel(count: number): string {
  if (count === 0) return 'bg-neutral-800';
  if (count <= 2) return 'bg-cyan-950';
  if (count <= 5) return 'bg-cyan-800';
  if (count <= 10) return 'bg-cyan-600';
  return 'bg-cyan-400';
}

export default function ActivityHeatmap({ activity, unit, year }: ActivityHeatmapProps) {
  const countsByDate = new Map(activity.map((entry) => [entry.date, entry.count]));
  const firstDay = new Date(Date.UTC(year, 0, 1));
  const lastDay = new Date(Date.UTC(year, 11, 31));
  const today = new Date();
  if (today.getUTCFullYear() === year && today < lastDay) {
    lastDay.setTime(Date.UTC(year, today.getUTCMonth(), today.getUTCDate()));
  }

  const cells: Array<{ date: string; count: number } | null> = Array.from(
    { length: firstDay.getUTCDay() },
    () => null,
  );

  for (const cursor = new Date(firstDay); cursor <= lastDay; cursor.setUTCDate(cursor.getUTCDate() + 1)) {
    const date = cursor.toISOString().slice(0, 10);
    cells.push({ date, count: countsByDate.get(date) ?? 0 });
  }

  while (cells.length % 7 !== 0) cells.push(null);

  const total = activity.reduce((sum, entry) => sum + entry.count, 0);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-sm text-neutral-400">
        <span>
          {total.toLocaleString()} {unit} in {year}
        </span>
        <span>Less</span>
      </div>
      <div className="overflow-x-auto pb-2">
        <div
          role="img"
          aria-label={`${total} ${unit} activity heatmap for ${year}`}
          className="grid w-max grid-flow-col grid-rows-7 gap-1"
        >
          {cells.map((cell, index) =>
            cell ? (
              <span
                key={cell.date}
                title={`${cell.date}: ${cell.count} ${unit}`}
                className={`h-3 w-3 rounded-sm ${getActivityLevel(cell.count)}`}
                aria-hidden="true"
              />
            ) : (
              <span key={`empty-${index}`} className="h-3 w-3" aria-hidden="true" />
            ),
          )}
        </div>
      </div>
      <div className="flex items-center justify-end gap-1 text-[10px] text-neutral-500" aria-hidden="true">
        <span className="mr-1">More</span>
        <span className="h-3 w-3 rounded-sm bg-neutral-800" />
        <span className="h-3 w-3 rounded-sm bg-cyan-950" />
        <span className="h-3 w-3 rounded-sm bg-cyan-800" />
        <span className="h-3 w-3 rounded-sm bg-cyan-600" />
        <span className="h-3 w-3 rounded-sm bg-cyan-400" />
      </div>
    </div>
  );
}
