import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../services/auth.jsx";
import { api } from "../services/http.js";

export function BudgetsPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");
  const [form, setForm] = useState({
    period: "monthly",
    amount: "",
    currency: "INR",
    startOn: new Date().toISOString().slice(0, 10),
    categoryId: ""
  });

  const expenseCats = useMemo(() => categories.filter((c) => c.type === "EXPENSE"), [categories]);

  async function load() {
    setError("");
    const [cats, budgets] = await Promise.all([api("/categories", { token }), api("/budgets", { token })]);
    setCategories(cats.items || []);
    setItems(budgets.items || []);
  }

  useEffect(() => {
    load().catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token]);

  async function create(e) {
    e.preventDefault();
    setError("");
    const body = {
      period: form.period,
      amount: Number(form.amount),
      currency: form.currency,
      startOn: form.startOn,
      categoryId: form.categoryId || null
    };
    await api("/budgets", { token, method: "POST", body });
    setForm((f) => ({ ...f, amount: "" }));
    await load();
  }

  async function remove(id) {
    setError("");
    await api(`/budgets/${id}`, { token, method: "DELETE" });
    await load();
  }

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card p-4 lg:col-span-1">
        <div className="text-sm font-extrabold text-slate-900">Create budget</div>
        <form className="mt-4 space-y-3" onSubmit={create}>
          <div>
            <div className="label">Period</div>
            <select className="input mt-1" value={form.period} onChange={(e) => setForm((f) => ({ ...f, period: e.target.value }))}>
              <option value="monthly">Monthly</option>
              <option value="weekly">Weekly</option>
            </select>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="label">Amount</div>
              <input className="input mt-1" value={form.amount} onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))} />
            </div>
            <div>
              <div className="label">Currency</div>
              <select className="input mt-1" value={form.currency} onChange={(e) => setForm((f) => ({ ...f, currency: e.target.value }))}>
                <option>INR</option>
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
              </select>
            </div>
          </div>
          <div>
            <div className="label">Start date</div>
            <input className="input mt-1" type="date" value={form.startOn} onChange={(e) => setForm((f) => ({ ...f, startOn: e.target.value }))} />
          </div>
          <div>
            <div className="label">Category (optional)</div>
            <select className="input mt-1" value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}>
              <option value="">All expenses</option>
              {expenseCats.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.icon ? `${c.icon} ` : ""}
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn w-full">Create</button>
          <div className="text-xs text-slate-500">Budgets are evaluated on the Dashboard as OK / WARN (80%) / OVER (100%).</div>
        </form>
      </section>

      <section className="card p-4 lg:col-span-2">
        <div className="text-sm font-extrabold text-slate-900">Budgets</div>
        {error ? <div className="mt-3 text-sm font-semibold text-red-600">{error}</div> : null}
        <div className="mt-4 overflow-auto">
          <table className="w-full min-w-[700px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">Period</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Currency</th>
                <th className="py-2">Start</th>
                <th className="py-2">Category</th>
                <th className="py-2">Action</th>
              </tr>
            </thead>
            <tbody>
              {items.map((b) => (
                <tr key={b._id} className="border-t border-slate-100">
                  <td className="py-2 font-semibold">{b.period}</td>
                  <td className="py-2">{b.amount}</td>
                  <td className="py-2">{b.currency}</td>
                  <td className="py-2">{new Date(b.startOn).toLocaleDateString()}</td>
                  <td className="py-2">{b.categoryId?.name || "All expenses"}</td>
                  <td className="py-2">
                    <button className="btn-secondary" onClick={() => remove(b._id)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {items.length === 0 ? (
                <tr>
                  <td className="py-3 text-slate-500" colSpan={6}>
                    No budgets yet.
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

