const RULES = [
  { kws: ["uber", "ola", "rapido", "metro"], category: "Travel" },
  { kws: ["zomato", "swiggy", "restaurant", "cafe", "coffee"], category: "Food" },
  { kws: ["amazon", "flipkart", "myntra"], category: "Shopping" },
  { kws: ["rent", "landlord"], category: "Rent" },
  { kws: ["electric", "electricity", "water bill", "gas", "wifi", "recharge"], category: "Bills" },
  { kws: ["school", "college", "course", "udemy", "coursera"], category: "Education" }
];

export function suggestCategoryName(description) {
  const d = String(description || "").toLowerCase();
  for (const r of RULES) {
    if (r.kws.some((k) => d.includes(k))) return r.category;
  }
  return null;
}

