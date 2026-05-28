import { useEffect, useMemo, useState } from "react";
import { Pie, PieChart, ResponsiveContainer, Tooltip, Line, LineChart, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { useAuth } from "../services/auth.jsx";
import { api } from "../services/http.js";
import { money } from "../utils/format.js";

export function DashboardPage() {
  const { token, user } = useAuth();
  const baseCurrency = user?.baseCurrency || "INR";
  const [summary, setSummary] = useState(null);
  const [trend, setTrend] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let alive = true;
    setError("");
    Promise.all([api("/dashboard/summary", { token }), api("/dashboard/trend?months=6", { token })])
      .then(([s, t]) => {
        if (!alive) return;
        setSummary(s);
        setTrend(t);
      })
      .catch((e) => setError(e.message));
    return () => {
      alive = false;
    };
  }, [token]);

  const pieData = useMemo(() => {
    const byCat = summary?.byCategory || {};
    return Object.entries(byCat)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8);
  }, [summary]);

  return (
    <div className="space-y-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold text-slate-900">Dashboard</h2>
          <p className="text-sm text-slate-600">Month summary, budgets, and trends (base currency).</p>
        </div>
      </div>

      {error ? <div className="card p-4 text-sm font-semibold text-red-600">{error}</div> : null}

      <section className="grid gap-4 md:grid-cols-3">
        <div className="card p-4">
          <div className="text-xs font-semibold text-slate-500">Income (this month)</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">{money(summary?.kpis?.income, baseCurrency)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold text-slate-500">Expense (this month)</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">{money(summary?.kpis?.expense, baseCurrency)}</div>
        </div>
        <div className="card p-4">
          <div className="text-xs font-semibold text-slate-500">Net (this month)</div>
          <div className="mt-1 text-2xl font-extrabold text-slate-900">{money(summary?.kpis?.net, baseCurrency)}</div>
        </div>
      </section>

      <section className="grid gap-4 lg:grid-cols-2">
        <div className="card p-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-sm font-extrabold text-slate-900">Category-wise spending</div>
              <div className="text-xs text-slate-500">Top categories (this month)</div>
            </div>
          </div>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Tooltip />
                <Pie data={pieData} dataKey="value" nameKey="name" outerRadius={110} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card p-4">
          <div className="text-sm font-extrabold text-slate-900">Monthly trend</div>
          <div className="text-xs text-slate-500">Income vs expense vs net</div>
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trend?.items || []}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="income" stroke="#16a34a" strokeWidth={2} />
                <Line type="monotone" dataKey="expense" stroke="#ef4444" strokeWidth={2} />
                <Line type="monotone" dataKey="net" stroke="#0f172a" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </section>

      <section className="card p-4">
        <div className="text-sm font-extrabold text-slate-900">Budget alerts</div>
        <div className="mt-3 overflow-auto">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">Budget</th>
                <th className="py-2">Spent</th>
                <th className="py-2">Limit</th>
                <th className="py-2">Usage</th>
                <th className="py-2">Status</th>
              </tr>
            </thead>
            <tbody>
              {(summary?.budgetAlerts || []).map((b) => (
                <tr key={b.budgetId} className="border-t border-slate-100">
                  <td className="py-2 font-semibold text-slate-900">{b.name}</td>
                  <td className="py-2">{money(b.spent, baseCurrency)}</td>
                  <td className="py-2">{money(b.limit, baseCurrency)}</td>
                  <td className="py-2">{Math.round((b.usage || 0) * 100)}%</td>
                  <td className="py-2">
                    <span
                      className={[
                        "rounded-full px-2 py-1 text-xs font-extrabold",
                        b.level === "OVER"
                          ? "bg-red-100 text-red-700"
                          : b.level === "WARN"
                            ? "bg-amber-100 text-amber-700"
                            : "bg-emerald-100 text-emerald-700"
                      ].join(" ")}
                    >
                      {b.level}
                    </span>
                  </td>
                </tr>
              ))}
              {(summary?.budgetAlerts || []).length === 0 ? (
                <tr>
                  <td className="py-3 text-slate-500" colSpan={5}>
                    No budgets yet. Create one in the Budgets tab.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}

