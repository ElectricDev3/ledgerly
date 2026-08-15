export type CategoryId =
  | "software"
  | "equipo"
  | "transporte"
  | "comidas"
  | "oficina"
  | "marketing"
  | "servicios"
  | "otro";

export interface Expense {
  id: string;
  date: string; // YYYY-MM-DD
  description: string;
  category: CategoryId;
  amountCents: number;
  client: string | null;
  billable: boolean;
}
