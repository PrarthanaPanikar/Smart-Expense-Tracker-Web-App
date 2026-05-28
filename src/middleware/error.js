export function notFound(req, res) {
  res.status(404).json({ error: "not_found" });
}

export function errorHandler(err, req, res, next) {
  if (err?.name === "ZodError") {
    return res.status(400).json({
      error: "validation_error",
      issues: err.issues?.map((i) => ({ path: i.path?.join("."), message: i.message })) || []
    });
  }

  const status = Number(err?.status) || 500;
  const message = status === 500 ? "server_error" : err?.message || "error";
  if (status === 500) console.error(err);
  res.status(status).json({ error: message });
}

