import { categoryLabel } from "./categories";
import type { Expense } from "./types";

function escapeCsvField(value: string): string {
  if (/[",\n]/.test(value)) return `"${value.replace(/"/g, '""')}"`;
  return value;
}

export function expensesToCsv(expenses: Expense[]): string {
  const header = ["Fecha", "Descripción", "Categoría", "Cliente", "Facturable", "Monto (MXN)"];
  const rows = expenses.map((e) => [
    e.date,
    e.description,
    categoryLabel(e.category),
    e.client ?? "",
    e.billable ? "Sí" : "No",
    (e.amountCents / 100).toFixed(2),
  ]);

  return [header, ...rows].map((row) => row.map(escapeCsvField).join(",")).join("\n");
}

export function downloadCsv(filename: string, csv: string): void {
  const blob = new Blob([`﻿${csv}`], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
