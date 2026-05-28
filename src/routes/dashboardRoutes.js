import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { monthlyTrend, summary } from "../controllers/dashboardController.js";

const r = Router();

r.get("/summary", auth, summary);
r.get("/trend", auth, monthlyTrend);

export default r;

