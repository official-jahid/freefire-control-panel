"use client";

import ParticlesBackground from "@/components/ParticlesBackground";
import { authClient } from "@/lib/auth-client";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Lock, Mail, User, UserPlus } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import * as z from "zod";

// Zod Schema ফর রেজিস্টার ভ্যালিডেশন
const registerSchema = z.object({
  name: z.string().min(3, "নাম অবশ্যই কমপক্ষে ৩ অক্ষরের হতে হবে।"),
  email: z.string().email("একটি সঠিক ইমেইল অ্যাড্রেস দিন।"),
  password: z.string().min(6, "পাসওয়ার্ড ন্যূনতম ৬ ক্যারেক্টারের হতে হবে।"),
});

type RegisterFormValues = z.infer<typeof registerSchema>;

export default function RegisterPage() {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
  });

  const onRegisterSubmit = async (data: RegisterFormValues) => {
    setIsLoading(true);

    await authClient.signUp.email(
      {
        email: data.email,
        password: data.password,
        name: data.name,
      },
      {
        onSuccess: () => {
          setIsLoading(false);
          toast.success("❄️ Core Account Created! Accessing System...", {});

          router.push("/"); // মেইন ড্যাশবোর্ডে রিডাইরেক্ট
        },
        onError: (ctx) => {
          setIsLoading(false);
          toast.error(ctx.error.message || "Registration failed.", {});
        },
      },
    );
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden p-4">
      <ParticlesBackground />

      <div className="relative w-full max-w-md rounded-2xl border border-cyan-500/20 bg-slate-900/40 p-8 shadow-[0_0_50px_rgba(6,182,212,0.05)] backdrop-blur-xl transition-all duration-500 hover:border-cyan-400/40">
        <div className="mb-8 text-center">
          <h1 className="bg-linear-to-r from-cyan-400 to-blue-500 bg-clip-text text-3xl font-black tracking-widest text-transparent">
            CREATE TERMINAL
          </h1>
          <p className="mt-2 font-mono text-xs text-cyan-500/60 uppercase">
            Register secondary control node
          </p>
        </div>

        <form
          onSubmit={handleSubmit(onRegisterSubmit)}
          className="space-y-5">
          {/* নাম ফিল্ড */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <User className="h-3.5 w-3.5 text-cyan-500/70" /> Identity Name
            </label>
            <input
              {...register("name")}
              placeholder="Jahid Ekbal"
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2.5 font-sans text-white placeholder-neutral-600 transition-all focus:border-cyan-500/60 focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] focus:outline-none"
            />
            {errors.name && (
              <p className="font-mono text-xs text-red-400">
                {errors.name.message}
              </p>
            )}
          </div>

          {/* ইমেইল ফিল্ড */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <Mail className="h-3.5 w-3.5 text-cyan-500/70" /> Core Vector
              Email
            </label>
            <input
              {...register("email")}
              placeholder="admin@regix.com"
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2.5 font-sans text-white placeholder-neutral-600 transition-all focus:border-cyan-500/60 focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] focus:outline-none"
            />
            {errors.email && (
              <p className="font-mono text-xs text-red-400">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* পাসওয়ার্ড ফিল্ড */}
          <div className="space-y-1.5">
            <label className="flex items-center gap-2 font-mono text-xs text-neutral-400">
              <Lock className="h-3.5 w-3.5 text-cyan-500/70" /> Access Keyphrase
            </label>
            <input
              type="password"
              {...register("password")}
              placeholder="••••••••"
              className="w-full rounded-xl border border-white/10 bg-slate-950/60 px-4 py-2.5 font-sans text-white placeholder-neutral-600 transition-all focus:border-cyan-500/60 focus:shadow-[0_0_15px_rgba(6,182,212,0.1)] focus:outline-none"
            />
            {errors.password && (
              <p className="font-mono text-xs text-red-400">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* সাবমিট বাটন */}
          <button
            type="submit"
            disabled={isLoading}
            className="mt-2 flex w-full transform cursor-pointer items-center justify-center gap-2 rounded-xl bg-linear-to-r from-cyan-500 to-blue-600 py-3 font-mono font-bold text-slate-950 shadow-[0_0_20px_rgba(6,182,212,0.2)] transition-all duration-300 hover:from-cyan-400 hover:to-blue-500 hover:shadow-[0_0_25px_rgba(6,182,212,0.4)] active:scale-95 disabled:opacity-50">
            {isLoading ?
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> GENERATING KEY...
              </>
            : <>
                <UserPlus className="h-4 w-4" /> INITIALIZE NODE
              </>
            }
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="font-mono text-xs text-neutral-500">
            Node already initialized?{" "}
            <Link
              href="/login"
              className="text-cyan-400 transition hover:underline">
              Authenticate Here
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
