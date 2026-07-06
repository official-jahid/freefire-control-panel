// src/lib/auth-client.ts
import { createAuthClient } from "better-auth/react";

export const authClient = createAuthClient({
  // ফ্রন্ট-এন্ড অ্যাপের বেস ইউআরএল লিংক
  baseURL: process.env.NEXT_PUBLIC_APP_URL,
});
