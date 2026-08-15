import { Edit2, Trash2 } from "lucide-react";
import { categoryColor, categoryLabel } from "@/lib/categories";
import { formatCurrency, formatDate } from "@/lib/format";
import type { Expense } from "@/lib/types";

interface ExpenseListProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (id: string) => void;
}

export function ExpenseList({ expenses, onEdit, onDelete }: ExpenseListProps) {
  if (expenses.length === 0) {
    return (
      <div className="rounded-lg border border-dashed border-slate-300 bg-white p-8 text-center text-sm text-slate-500">
        No hay gastos que coincidan con los filtros.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {expenses.map((e) => (
        <div key={e.id} className="flex items-center justify-between gap-3 rounded-lg border border-slate-200 bg-white p-4">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ backgroundColor: categoryColor(e.category) }}
              aria-hidden
            />
            <div className="min-w-0">
              <p className="truncate text-sm font-medium text-slate-900">{e.description}</p>
              <p className="mt-0.5 text-xs text-slate-500">
                {formatDate(e.date)} · {categoryLabel(e.category)}
                {e.client && ` · ${e.client}`}
                {e.billable && " · Facturable"}
              </p>
            </div>
          </div>
          <div className="flex shrink-0 items-center gap-3">
            <span className="font-mono text-sm text-slate-900">{formatCurrency(e.amountCents)}</span>
            <button onClick={() => onEdit(e)} className="text-slate-400 hover:text-slate-700">
              <Edit2 size={14} />
            </button>
            <button onClick={() => onDelete(e.id)} className="text-slate-400 hover:text-red-600">
              <Trash2 size={14} />
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
