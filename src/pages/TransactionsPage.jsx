import { useEffect, useMemo, useState } from "react";
import { useAuth } from "../services/auth.jsx";
import { api } from "../services/http.js";

const emptyForm = () => ({
  type: "EXPENSE",
  amount: "",
  currency: "INR",
  date: new Date().toISOString().slice(0, 10),
  description: "",
  categoryId: ""
});

export function TransactionsPage() {
  const { token } = useAuth();
  const [categories, setCategories] = useState([]);
  const [items, setItems] = useState([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(1);
  const [filters, setFilters] = useState({ type: "", categoryId: "" });
  const [form, setForm] = useState(emptyForm);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");
  const size = 10;

  async function load() {
    setError("");
    const qs = new URLSearchParams({ page: String(page), size: String(size) });
    if (filters.type) qs.set("type", filters.type);
    if (filters.categoryId) qs.set("categoryId", filters.categoryId);

    const [cats, tx] = await Promise.all([api("/categories", { token }), api(`/transactions?${qs}`, { token })]);
    setCategories(cats.items || []);
    setItems(tx.items || []);
    setTotal(tx.total || 0);
  }

  useEffect(() => {
    load().catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, page, filters.type, filters.categoryId]);

  const expenseCats = useMemo(() => categories.filter((c) => c.type === "EXPENSE"), [categories]);
  const incomeCats = useMemo(() => categories.filter((c) => c.type === "INCOME"), [categories]);
  const catsForForm = form.type === "INCOME" ? incomeCats : expenseCats;

  async function createTxn(e) {
    e.preventDefault();
    setError("");
    const body = {
      ...form,
      amount: Number(form.amount),
      categoryId: form.categoryId || undefined
    };
    await api("/transactions", { token, method: "POST", body });
    setForm(emptyForm());
    setPage(1);
    await load();
  }

  async function remove(id) {
    setError("");
    await api(`/transactions/${id}`, { token, method: "DELETE" });
    await load();
  }

  async function saveEdit(e) {
    e.preventDefault();
    setError("");
    const body = {
      type: editing.type,
      amount: Number(editing.amount),
      currency: editing.currency,
      date: editing.date,
      description: editing.description,
      categoryId: editing.categoryId || undefined
    };
    await api(`/transactions/${editing._id}`, { token, method: "PATCH", body });
    setEditing(null);
    await load();
  }

  const pages = Math.max(1, Math.ceil(total / size));

  return (
    <div className="grid gap-4 lg:grid-cols-3">
      <section className="card p-4 lg:col-span-1">
        <div className="text-sm font-extrabold text-slate-900">Add transaction</div>
        <form className="mt-4 space-y-3" onSubmit={createTxn}>
          <div>
            <div className="label">Type</div>
            <select className="input mt-1" value={form.type} onChange={(e) => setForm((f) => ({ ...f, type: e.target.value, categoryId: "" }))}>
              <option value="EXPENSE">Expense</option>
              <option value="INCOME">Income</option>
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
            <div className="label">Date</div>
            <input className="input mt-1" type="date" value={form.date} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} />
          </div>
          <div>
            <div className="label">Description</div>
            <input className="input mt-1" value={form.description} onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))} />
          </div>
          <div>
            <div className="label">Category (optional)</div>
            <select className="input mt-1" value={form.categoryId} onChange={(e) => setForm((f) => ({ ...f, categoryId: e.target.value }))}>
              <option value="">Auto / None</option>
              {catsForForm.map((c) => (
                <option key={c._id} value={c._id}>
                  {c.icon ? `${c.icon} ` : ""}
                  {c.name}
                </option>
              ))}
            </select>
          </div>
          <button className="btn w-full">Save</button>
          <div className="text-xs text-slate-500">
            Tip: try descriptions like “zomato” or “uber” to see auto-categorization (if that category exists).
          </div>
        </form>
      </section>

      <section className="card p-4 lg:col-span-2">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="text-sm font-extrabold text-slate-900">Transactions</div>
            <div className="text-xs text-slate-500">Edit / delete, filter by type or category.</div>
          </div>
          <div className="flex gap-2">
            <div>
              <div className="label">Type</div>
              <select className="input mt-1" value={filters.type} onChange={(e) => setFilters((f) => ({ ...f, type: e.target.value }))}>
                <option value="">All</option>
                <option value="EXPENSE">Expense</option>
                <option value="INCOME">Income</option>
              </select>
            </div>
            <div>
              <div className="label">Category</div>
              <select className="input mt-1" value={filters.categoryId} onChange={(e) => setFilters((f) => ({ ...f, categoryId: e.target.value }))}>
                <option value="">All</option>
                {categories.map((c) => (
                  <option key={c._id} value={c._id}>
                    {c.name} ({c.type})
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {error ? <div className="mt-3 text-sm font-semibold text-red-600">{error}</div> : null}

        <div className="mt-4 overflow-auto">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead className="text-xs uppercase text-slate-500">
              <tr>
                <th className="py-2">Date</th>
                <th className="py-2">Type</th>
                <th className="py-2">Description</th>
                <th className="py-2">Category</th>
                <th className="py-2">Amount</th>
                <th className="py-2">Source</th>
                <th className="py-2">Actions</th>
              </tr>
            </thead>
            <tbody>
              {items.map((t) => (
                <tr key={t._id} className="border-t border-slate-100">
                  <td className="py-2">{new Date(t.date).toLocaleDateString()}</td>
                  <td className="py-2 font-semibold">{t.type}</td>
                  <td className="py-2">{t.description || "-"}</td>
                  <td className="py-2">{t.categoryId?.name || "Uncategorized"}</td>
                  <td className="py-2">
                    {t.amount} {t.currency}
                  </td>
                  <td className="py-2">{t.source}</td>
                  <td className="py-2">
                    <div className="flex gap-2">
                      <button className="btn-secondary" onClick={() => setEditing(toEditState(t))}>
                        Edit
                      </button>
                      <button className="btn-secondary" onClick={() => remove(t._id)}>
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {items.length === 0 ? (
                <tr>
                  <td className="py-3 text-slate-500" colSpan={7}>
                    No transactions found.
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-slate-600">
            Page <b>{page}</b> of <b>{pages}</b> · Total <b>{total}</b>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary" disabled={page <= 1} onClick={() => setPage((p) => p - 1)}>
              Prev
            </button>
            <button className="btn-secondary" disabled={page >= pages} onClick={() => setPage((p) => p + 1)}>
              Next
            </button>
          </div>
        </div>
      </section>

      {editing ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="card w-full max-w-lg p-5">
            <div className="flex items-center justify-between">
              <div className="text-sm font-extrabold text-slate-900">Edit transaction</div>
              <button className="btn-secondary" onClick={() => setEditing(null)}>
                Close
              </button>
            </div>
            <form className="mt-4 space-y-3" onSubmit={saveEdit}>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="label">Type</div>
                  <select
                    className="input mt-1"
                    value={editing.type}
                    onChange={(e) => setEditing((x) => ({ ...x, type: e.target.value, categoryId: "" }))}
                  >
                    <option value="EXPENSE">Expense</option>
                    <option value="INCOME">Income</option>
                  </select>
                </div>
                <div>
                  <div className="label">Date</div>
                  <input
                    className="input mt-1"
                    type="date"
                    value={editing.date}
                    onChange={(e) => setEditing((x) => ({ ...x, date: e.target.value }))}
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <div className="label">Amount</div>
                  <input className="input mt-1" value={editing.amount} onChange={(e) => setEditing((x) => ({ ...x, amount: e.target.value }))} />
                </div>
                <div>
                  <div className="label">Currency</div>
                  <select className="input mt-1" value={editing.currency} onChange={(e) => setEditing((x) => ({ ...x, currency: e.target.value }))}>
                    <option>INR</option>
                    <option>USD</option>
                    <option>EUR</option>
                    <option>GBP</option>
                  </select>
                </div>
              </div>
              <div>
                <div className="label">Description</div>
                <input
                  className="input mt-1"
                  value={editing.description}
                  onChange={(e) => setEditing((x) => ({ ...x, description: e.target.value }))}
                />
              </div>
              <div>
                <div className="label">Category</div>
                <select
                  className="input mt-1"
                  value={editing.categoryId}
                  onChange={(e) => setEditing((x) => ({ ...x, categoryId: e.target.value }))}
                >
                  <option value="">Auto / None</option>
                  {(editing.type === "INCOME" ? incomeCats : expenseCats).map((c) => (
                    <option key={c._id} value={c._id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <button className="btn w-full">Save changes</button>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

function toEditState(t) {
  return {
    _id: t._id,
    type: t.type,
    amount: String(t.amount ?? ""),
    currency: t.currency || "INR",
    date: new Date(t.date).toISOString().slice(0, 10),
    description: t.description || "",
    categoryId: t.categoryId?._id || ""
  };
}

