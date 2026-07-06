// src/app/api/auth/[...better-auth]/route.ts
import { auth } from "@/lib/auth";
import { toNextJsHandler } from "better-auth/next-js";

// Better Auth সার্ভারকে Next.js কম্প্যাটিবল হ্যান্ডলারে রূপান্তর
const handler = toNextJsHandler(auth);

export const GET = handler;
export const POST = handler;
