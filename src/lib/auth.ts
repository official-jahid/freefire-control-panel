// src/lib/auth.ts
import { betterAuth } from "better-auth";
import Database from "better-sqlite3"; // bun:sqlite এর বদলে better-sqlite3

// ফাইল-বেসড SQLite ডাটাবেস তৈরি করা হলো
const sqliteDb = new Database("auth.db");

export const auth = betterAuth({
  // Better Auth-কে ডিরেক্ট ড্রাইভার ইনস্ট্যান্স এবং টাইপ পাস করা হলো
  database: {
    db: sqliteDb,
    type: "sqlite",
  },

  emailAndPassword: {
    enabled: true,
    autoSignIn: true,
  },

  secret: process.env.BETTER_AUTH_SECRET,
});
