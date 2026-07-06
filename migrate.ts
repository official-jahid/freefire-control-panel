// migrate.ts
import Database from "better-sqlite3";
import { auth } from "./src/lib/auth";

async function runProgrammaticMigration() {
  console.log("⏳ Fetching database schema from Better Auth...");

  // Better Auth-এর ইন্টারনাল এপিআই থেকে সরাসরি SQL মাইগ্রেশন স্ক্রিপ্টটি তুলে আনা হচ্ছে
  const migration = await auth.getMigration();

  if (!migration || !migration.compile) {
    console.log("✅ Database is already up to date or no migrations needed.");
    return;
  }

  console.log("⚙️ Injecting tables into auth.db directly...");

  // তোমার অলরেডি ইনস্টল করা better-sqlite3 দিয়ে সরাসরি SQL রান করানো হচ্ছে
  const db = new Database("auth.db");
  db.exec(migration.compile);

  console.log(
    "🚀 Success! All Better Auth tables (`user`, `session`, etc.) have been injected safely.",
  );
}

runProgrammaticMigration().catch((err) => {
  console.error("❌ Programmatic Migration Failed:", err);
});
