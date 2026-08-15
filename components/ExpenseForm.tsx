"use client";

import { useState } from "react";
import { Button } from "./ui/Button";
import { CATEGORIES } from "@/lib/categories";
import { todayInputValue } from "@/lib/format";
import type { CategoryId, Expense } from "@/lib/types";

interface ExpenseFormProps {
  initial?: Expense;
  onSave: (expense: Omit<Expense, "id">) => void;
  onCancel?: () => void;
}

export function ExpenseForm({ initial, onSave, onCancel }: ExpenseFormProps) {
  const [date, setDate] = useState(initial?.date ?? todayInputValue());
  const [description, setDescription] = useState(initial?.description ?? "");
  const [category, setCategory] = useState<CategoryId>(initial?.category ?? "software");
  const [amount, setAmount] = useState(initial ? (initial.amountCents / 100).toString() : "");
  const [client, setClient] = useState(initial?.client ?? "");
  const [billable, setBillable] = useState(initial?.billable ?? false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const amountCents = Math.round(Number(amount) * 100);
    if (!description.trim() || !Number.isFinite(amountCents) || amountCents <= 0) return;

    onSave({
      date,
      description: description.trim(),
      category,
      amountCents,
      client: client.trim() || null,
      billable,
    });

    if (!initial) {
      setDescription("");
      setAmount("");
      setClient("");
      setBillable(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-slate-200 bg-white p-5">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Fecha</span>
          <input
            type="date"
            required
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Monto (MXN)</span>
          <input
            type="number"
            required
            min={0.01}
            step="0.01"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0.00"
            className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>
      </div>

      <label className="mt-3 block">
        <span className="mb-1 block text-xs font-medium text-slate-600">Descripción</span>
        <input
          required
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Ej. Suscripción de Figma"
          className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
        />
      </label>

      <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Categoría</span>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as CategoryId)}
            className="w-full rounded-md border border-slate-300 bg-white px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          >
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>
                {c.label}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block text-xs font-medium text-slate-600">Cliente (opcional)</span>
          <input
            value={client}
            onChange={(e) => setClient(e.target.value)}
            placeholder="Ej. Estudio Luna"
            className="w-full rounded-md border border-slate-300 px-2.5 py-1.5 text-sm text-slate-900 focus:border-slate-500 focus:outline-none focus:ring-2 focus:ring-slate-200"
          />
        </label>
      </div>

      <label className="mt-3 flex items-center gap-2 text-sm text-slate-700">
        <input
          type="checkbox"
          checked={billable}
          onChange={(e) => setBillable(e.target.checked)}
          className="rounded border-slate-300"
        />
        Facturable a un cliente
      </label>

      <div className="mt-4 flex gap-2">
        <Button type="submit">{initial ? "Guardar cambios" : "Agregar gasto"}</Button>
        {onCancel && (
          <Button type="button" variant="ghost" onClick={onCancel}>
            Cancelar
          </Button>
        )}
      </div>
    </form>
  );
}
