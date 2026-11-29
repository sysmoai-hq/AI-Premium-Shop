import { useState } from "react";
import { offerFor, matchesQuery, type DirectoryLang, type ToolSummary } from "@/lib/aiDirectory";
import { TEXT } from "./directoryText";

export function useFilters() {
  const [query, setQuery] = useState("");
  const [onlyShop, setOnlyShop] = useState(false);
  const [onlyFree, setOnlyFree] = useState(false);
  const normalized = query.trim().toLowerCase();
  const matches = (tool: ToolSummary & { provider?: string }) =>
    (!normalized || matchesQuery(tool, normalized)) &&
    (!onlyShop || (offerFor(tool.slug).kind === "priced" && tool.status !== "closed")) &&
    (!onlyFree || tool.free);
  return { query, setQuery, onlyShop, setOnlyShop, onlyFree, setOnlyFree, matches };
}

export function DirectoryFilters({ filters, lang }: { filters: ReturnType<typeof useFilters>; lang: DirectoryLang }) {
  const t = TEXT[lang];
  const options = [
    { label: t.onlyShop, value: filters.onlyShop, set: filters.setOnlyShop },
    { label: t.onlyFree, value: filters.onlyFree, set: filters.setOnlyFree },
  ];
  return (
    <div className="flex flex-wrap gap-x-6">
      {options.map((option) => (
        <label key={option.label} className="inline-flex min-h-11 cursor-pointer items-center gap-2 text-sm text-slate-200">
          <input type="checkbox" checked={option.value} onChange={(event) => option.set(event.target.checked)} className="h-5 w-5 accent-[#f4b942]" />
          {option.label}
        </label>
      ))}
    </div>
  );
}
