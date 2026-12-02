export function DeveloperVisual() {
  return (
    <div className="mx-auto w-full max-w-sm sm:max-w-md lg:max-w-none">
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white shadow-lg">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-slate-200 bg-slate-50 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-yellow-400" aria-hidden="true" />
          <span className="h-3 w-3 rounded-full bg-green-400" aria-hidden="true" />
          <span className="ml-2 text-xs text-slate-500">collaboration.tsx</span>
        </div>

        {/* Code body */}
        <div className="overflow-x-auto bg-navy-900 p-4">
          <pre className="font-mono text-xs leading-6 text-slate-200 sm:text-sm">
            <code>{`// Pairing session
const team = await findTeammates({
  stack: ["TypeScript", "Tailwind"],
  level: "intermediate",
});

team.forEach((dev) => {
  console.log(\`Welcome, \${dev.name}\`);
});`}</code>
          </pre>
        </div>

        {/* Collaboration indicator */}
        <div className="flex items-center justify-between border-t border-slate-200 bg-white px-4 py-3">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2" aria-hidden="true">
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-100 text-xs font-semibold text-blue-700 ring-2 ring-white">
                A
              </span>
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy-900 text-xs font-semibold text-white ring-2 ring-white">
                M
              </span>
            </div>
            <span className="text-xs text-slate-600">2 collaborators</span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-green-600">
            <span
              className="h-1.5 w-1.5 rounded-full bg-green-500"
              aria-hidden="true"
            />
            Live
          </span>
        </div>
      </div>
    </div>
  );
}
