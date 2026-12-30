const COLUMNS = [
  { label: "Name", width: "w-32" },
  { label: "Username", width: "w-20" },
  { label: "Email", width: "w-40" },
  { label: "Phone", width: "w-28" },
  { label: "City", width: "w-24" },
  { label: "Company", width: "w-32" },
  { label: "Website", width: "w-24" },
];

const BAR = "animate-pulse rounded bg-border motion-reduce:animate-none";

export function UsersTableSkeleton({ rows = 5 }: { rows?: number }) {
  return (
    <div role="status">
      <span className="sr-only">Loading users…</span>
      <h1 className="mb-6 text-2xl font-bold">Users</h1>

      <div className="overflow-x-auto" aria-hidden="true">
        <table className="w-full border-collapse text-[0.9rem]">
          <thead>
            <tr className="border-b-2 border-border text-left">
              {COLUMNS.map(({ label }) => (
                <th
                  key={label}
                  className="px-4 py-3 text-xs font-semibold uppercase tracking-wider text-muted"
                >
                  {label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {Array.from({ length: rows }, (_, i) => (
              <tr key={i} className="border-b border-border">
                {COLUMNS.map(({ label, width }) => (
                  <td key={label} className="px-4 py-3.5 align-middle">
                    <div className="flex h-[1.35rem] items-center">
                      <div className={`h-3.5 ${width} ${BAR}`} />
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div
        className="mt-4 flex items-center justify-between"
        aria-hidden="true"
      >
        <div className={`h-3 w-64 ${BAR}`} />
        <div className="flex gap-2">
          <div className={`h-9 w-9 ${BAR}`} />
          <div className={`h-9 w-9 ${BAR}`} />
          <div className={`h-9 w-20 ${BAR}`} />
        </div>
      </div>
    </div>
  );
}
