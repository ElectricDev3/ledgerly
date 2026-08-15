import { Search } from "lucide-react";
import { CATEGORIES } from "@/lib/categories";
import type { CategoryId } from "@/lib/types";

export interface Filters {
  from: string;
  to: string;
  category: CategoryId | "all";
  search: string;
}

interface FiltersBarProps {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export function FiltersBar({ filters, onChange }: FiltersBarProps) {
  function set<K extends keyof Filters>(key: K, value: Filters[K]) {
    onChange({ ...filters, [key]: value });
  }

  return (
    <div className="flex flex-wrap items-end gap-3 rounded-lg border border-slate-200 bg-white p-4">
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-600">Desde</span>
        <input
          type="date"
          value={filters.from}
          onChange={(e) => set("from", e.target.value)}
          className="rounded-md border border-slate-300 px-2 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-600">Hasta</span>
        <input
          type="date"
          value={filters.to}
          onChange={(e) => set("to", e.target.value)}
          className="rounded-md border border-slate-300 px-2 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
        />
      </label>
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-slate-600">Categoría</span>
        <select
          value={filters.category}
          onChange={(e) => set("category", e.target.value as Filters["category"])}
          className="rounded-md border border-slate-300 bg-white px-2 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
        >
          <option value="all">Todas</option>
          {CATEGORIES.map((c) => (
            <option key={c.id} value={c.id}>
              {c.label}
            </option>
          ))}
        </select>
      </label>
      <label className="block min-w-[10rem] flex-1">
        <span className="mb-1 block text-xs font-medium text-slate-600">Buscar</span>
        <div className="relative">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            value={filters.search}
            onChange={(e) => set("search", e.target.value)}
            placeholder="Descripción o cliente…"
            className="w-full rounded-md border border-slate-300 py-1.5 pl-8 pr-2 text-sm text-slate-900 focus:border-slate-500 focus:outline-none"
          />
        </div>
      </label>
    </div>
  );
}
