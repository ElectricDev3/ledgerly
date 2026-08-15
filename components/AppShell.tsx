import { Logo } from "./Logo";
import { LedgerlyView } from "./LedgerlyView";

export function AppShell() {
  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white px-8 py-4">
        <Logo />
      </header>
      <main className="mx-auto max-w-4xl px-8 py-8">
        <LedgerlyView />
      </main>
    </div>
  );
}
