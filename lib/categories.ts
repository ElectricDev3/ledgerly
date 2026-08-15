import type { CategoryId } from "./types";

export interface CategoryDef {
  id: CategoryId;
  label: string;
  color: string;
}

// Colors are the dataviz skill's validated categorical palette (light-mode slots 1-8,
// fixed order — CVD-safe, worst adjacent ΔE 9.1). Never reassign by rank/sort order.
export const CATEGORIES: CategoryDef[] = [
  { id: "software", label: "Software y suscripciones", color: "#2a78d6" },
  { id: "equipo", label: "Equipo", color: "#eb6834" },
  { id: "transporte", label: "Transporte", color: "#1baf7a" },
  { id: "comidas", label: "Comidas", color: "#eda100" },
  { id: "oficina", label: "Oficina", color: "#e87ba4" },
  { id: "marketing", label: "Marketing", color: "#008300" },
  { id: "servicios", label: "Servicios profesionales", color: "#4a3aa7" },
  { id: "otro", label: "Otro", color: "#e34948" },
];

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.label ?? id;
}

export function categoryColor(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)?.color ?? "#898781";
}
