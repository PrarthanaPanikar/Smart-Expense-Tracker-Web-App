import { NavLink, Outlet } from "react-router-dom";
import { useAuth } from "../services/auth.jsx";

function NavItem({ to, children }) {
  return (
    <NavLink
      to={to}
      end={to === "/"}
      className={({ isActive }) =>
        [
          "rounded-xl px-3 py-2 text-sm font-semibold",
          isActive ? "bg-slate-900 text-white" : "text-slate-700 hover:bg-slate-100"
        ].join(" ")
      }
    >
      {children}
    </NavLink>
  );
}

export function AppLayout() {
  const { user, logout } = useAuth();

  return (
    <div className="min-h-full bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-slate-900 text-white">
              ₹
            </div>
            <div>
              <div className="text-sm font-extrabold text-slate-900">Smart Expense Tracker</div>
              <div className="text-xs text-slate-500">
                {user?.email || "—"} · Base: {user?.baseCurrency || "INR"}
              </div>
            </div>
          </div>
          <button className="btn-secondary" onClick={logout}>
            Logout
          </button>
        </div>
        <nav className="mx-auto flex max-w-6xl gap-2 px-4 pb-3">
          <NavItem to="/">Dashboard</NavItem>
          <NavItem to="/transactions">Transactions</NavItem>
          <NavItem to="/budgets">Budgets</NavItem>
          <NavItem to="/import">Import</NavItem>
        </nav>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-6">
        <Outlet />
      </main>
    </div>
  );
}

