import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { z } from "zod";
import { User } from "../models/User.js";

const registerSchema = z.object({
  name: z.string().trim().min(1).max(50).optional(),
  email: z.string().email(),
  password: z.string().min(6).max(72)
});

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1).max(72)
});

function signToken(user) {
  return jwt.sign({ id: user._id.toString(), email: user.email }, process.env.JWT_SECRET, {
    expiresIn: "7d"
  });
}

export async function register(req, res) {
  const body = registerSchema.parse(req.body);
  const existing = await User.findOne({ email: body.email });
  if (existing) return res.status(409).json({ error: "email_already_used" });

  const passwordHash = await bcrypt.hash(body.password, 10);
  const user = await User.create({
    name: body.name,
    email: body.email,
    passwordHash,
    baseCurrency: process.env.BASE_CURRENCY || "INR"
  });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, baseCurrency: user.baseCurrency } });
}

export async function login(req, res) {
  const body = loginSchema.parse(req.body);
  const user = await User.findOne({ email: body.email });
  if (!user) return res.status(401).json({ error: "invalid_credentials" });

  const ok = await bcrypt.compare(body.password, user.passwordHash);
  if (!ok) return res.status(401).json({ error: "invalid_credentials" });

  const token = signToken(user);
  res.json({ token, user: { id: user._id, name: user.name, email: user.email, baseCurrency: user.baseCurrency } });
}

export async function me(req, res) {
  const user = await User.findById(req.user.id).select("_id name email baseCurrency");
  res.json({ user });
}

