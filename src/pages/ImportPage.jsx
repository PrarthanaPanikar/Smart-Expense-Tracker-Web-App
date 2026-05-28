import { useState } from "react";
import { useAuth } from "../services/auth.jsx";
import { uploadFile } from "../services/http.js";

export function ImportPage() {
  const { token } = useAuth();
  const [csvFile, setCsvFile] = useState(null);
  const [ocrFile, setOcrFile] = useState(null);
  const [csvResult, setCsvResult] = useState(null);
  const [ocrResult, setOcrResult] = useState(null);
  const [error, setError] = useState("");

  const [mapping, setMapping] = useState({
    dateField: "Date",
    descriptionField: "Description",
    amountField: "Amount",
    typeField: "Type",
    currency: "INR"
  });

  async function doCsvImport() {
    setError("");
    setCsvResult(null);
    if (!csvFile) return setError("Select a CSV file first");
    try {
      const j = await uploadFile("/import/csv", "file", csvFile, mapping, { token });
      setCsvResult(j);
    } catch (e) {
      setError(e.message);
    }
  }

  async function doOcrStub() {
    setError("");
    setOcrResult(null);
    if (!ocrFile) return setError("Select an image first");
    try {
      const j = await uploadFile("/import/ocr", "image", ocrFile, {}, { token });
      setOcrResult(j);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="card p-4">
        <div className="text-sm font-extrabold text-slate-900">CSV import (bank-style export)</div>
        <p className="mt-1 text-sm text-slate-600">
          Upload a CSV and map the column names. Rows will be saved as transactions (source = <b>csv</b>).
        </p>

        <div className="mt-4 space-y-3">
          <input type="file" accept=".csv" onChange={(e) => setCsvFile(e.target.files?.[0] || null)} />

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="label">Date field</div>
              <input className="input mt-1" value={mapping.dateField} onChange={(e) => setMapping((m) => ({ ...m, dateField: e.target.value }))} />
            </div>
            <div>
              <div className="label">Amount field</div>
              <input className="input mt-1" value={mapping.amountField} onChange={(e) => setMapping((m) => ({ ...m, amountField: e.target.value }))} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="label">Description field</div>
              <input
                className="input mt-1"
                value={mapping.descriptionField}
                onChange={(e) => setMapping((m) => ({ ...m, descriptionField: e.target.value }))}
              />
            </div>
            <div>
              <div className="label">Type field (optional)</div>
              <input className="input mt-1" value={mapping.typeField} onChange={(e) => setMapping((m) => ({ ...m, typeField: e.target.value }))} />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <div className="label">Currency</div>
              <select className="input mt-1" value={mapping.currency} onChange={(e) => setMapping((m) => ({ ...m, currency: e.target.value }))}>
                <option>INR</option>
                <option>USD</option>
                <option>EUR</option>
                <option>GBP</option>
              </select>
            </div>
            <div className="text-xs text-slate-500">
              Type values supported: income/expense, credit/debit, cr/dr, +/-
            </div>
          </div>

          <button className="btn" onClick={doCsvImport}>
            Import CSV
          </button>

          {csvResult ? (
            <div className="mt-2 rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">
              Imported: {csvResult.imported}
            </div>
          ) : null}
        </div>
      </section>

      <section className="card p-4">
        <div className="text-sm font-extrabold text-slate-900">Receipt OCR (stub)</div>
        <p className="mt-1 text-sm text-slate-600">
          This is a demo stub (no real OCR yet). Upload an image and the API returns mock extracted lines.
        </p>

        <div className="mt-4 space-y-3">
          <input type="file" accept="image/*" onChange={(e) => setOcrFile(e.target.files?.[0] || null)} />
          <button className="btn" onClick={doOcrStub}>
            Run OCR stub
          </button>
          {ocrResult ? (
            <div className="rounded-xl bg-slate-50 p-3 text-sm">
              <div className="text-xs font-semibold text-slate-600">Extracted lines</div>
              <ul className="mt-2 list-disc pl-5">
                {(ocrResult.lines || []).map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
              <div className="mt-2 text-xs text-slate-500">{ocrResult.next}</div>
            </div>
          ) : null}
        </div>
      </section>

      {error ? <div className="card p-4 text-sm font-semibold text-red-600 lg:col-span-2">{error}</div> : null}
    </div>
  );
}

