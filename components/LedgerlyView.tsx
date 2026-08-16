"use client";

import { useEffect, useMemo, useState } from "react";
import { Download, Plus } from "lucide-react";
import { Button } from "./ui/Button";
import { ExpenseForm } from "./ExpenseForm";
import { ExpenseList } from "./ExpenseList";
import { CategoryChart } from "./CategoryChart";
import { StatTile } from "./StatTile";
import { FiltersBar, type Filters } from "./FiltersBar";
import { getExpenses, saveExpenses } from "@/lib/storage";
import { downloadCsv, expensesToCsv } from "@/lib/csv";
import { formatCurrency, todayInputValue } from "@/lib/format";
import type { Expense } from "@/lib/types";

function monthStart(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-01`;
}

function defaultFilters(): Filters {
  return { from: monthStart(), to: todayInputValue(), category: "all", search: "" };
}

export function LedgerlyView() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loaded, setLoaded] = useState(false);
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Expense | null>(null);

  /* eslint-disable react-hooks/set-state-in-effect */
  useEffect(() => {
    setExpenses(getExpenses());
    setLoaded(true);
  }, []);
  /* eslint-enable react-hooks/set-state-in-effect */

  function persist(next: Expense[]) {
    setExpenses(next);
    saveExpenses(next);
  }

  function handleAdd(data: Omit<Expense, "id">) {
    persist([...expenses, { ...data, id: crypto.randomUUID() }]);
    setShowForm(false);
  }

  function handleUpdate(data: Omit<Expense, "id">) {
    if (!editing) return;
    persist(expenses.map((e) => (e.id === editing.id ? { ...data, id: editing.id } : e)));
    setEditing(null);
  }

  function handleDelete(id: string) {
    persist(expenses.filter((e) => e.id !== id));
  }

  const filtered = useMemo(() => {
    return expenses
      .filter((e) => (filters.from ? e.date >= filters.from : true))
      .filter((e) => (filters.to ? e.date <= filters.to : true))
      .filter((e) => (filters.category === "all" ? true : e.category === filters.category))
      .filter((e) => {
        if (!filters.search.trim()) return true;
        const q = filters.search.trim().toLowerCase();
        return e.description.toLowerCase().includes(q) || (e.client ?? "").toLowerCase().includes(q);
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, filters]);

  const totalCents = filtered.reduce((sum, e) => sum + e.amountCents, 0);
  const billableCents = filtered.filter((e) => e.billable).reduce((sum, e) => sum + e.amountCents, 0);

  function handleExport() {
    downloadCsv(`gastos-${todayInputValue()}.csv`, expensesToCsv(filtered));
  }

  if (!loaded) {
    return <div className="flex min-h-[50vh] items-center justify-center text-sm text-slate-400">Cargando…</div>;
  }

  return (
    <div>
      <div className="mb-6 flex items-start justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight text-slate-900">Gastos</h1>
          <p className="text-sm text-slate-500">
            Tus gastos personales de freelancer: sin cuenta de negocio, sin equipo, sin nada que
            configurar.
          </p>
        </div>
        <div className="flex shrink-0 gap-2">
          <Button variant="secondary" onClick={handleExport} disabled={filtered.length === 0}>
            <Download size={14} /> Exportar CSV
          </Button>
          <Button onClick={() => setShowForm((v) => !v)}>
            <Plus size={14} /> Agregar gasto
          </Button>
        </div>
      </div>

      {showForm && (
        <div className="mb-6">
          <ExpenseForm onSave={handleAdd} onCancel={() => setShowForm(false)} />
        </div>
      )}

      {editing && (
        <div className="mb-6">
          <ExpenseForm initial={editing} onSave={handleUpdate} onCancel={() => setEditing(null)} />
        </div>
      )}

      <div className="mb-6">
        <FiltersBar filters={filters} onChange={setFilters} />
      </div>

      <div className="mb-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <StatTile label="Total del período" value={formatCurrency(totalCents)} />
        <StatTile label="Facturable a clientes" value={formatCurrency(billableCents)} />
        <StatTile label="Número de gastos" value={String(filtered.length)} />
      </div>

      <div className="mb-6">
        <CategoryChart expenses={filtered} />
      </div>

      <ExpenseList expenses={filtered} onEdit={setEditing} onDelete={handleDelete} />
    </div>
  );
}
