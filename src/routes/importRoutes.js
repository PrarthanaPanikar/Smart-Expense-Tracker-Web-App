import { Router } from "express";
import { auth } from "../middleware/auth.js";
import { importCsv, ocrStub, upload } from "../controllers/importController.js";

const r = Router();

r.post("/csv", auth, upload.single("file"), importCsv);
r.post("/ocr", auth, upload.single("image"), ocrStub);

export default r;

