"use client";

import ParticlesBackground from "@/components/ParticlesBackground";
import { authClient } from "@/lib/auth-client";
import {
  Cpu,
  Eye,
  Loader2,
  LogOut,
  Network,
  Power,
  ShieldAlert,
  Target,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { toast } from "react-toastify";

export default function DashboardPage() {
  const router = useRouter();

  // Better Auth সেশন ট্র্যাকিং হুক
  const { data: session, isPending } = authClient.useSession();

  // চিট ফিচারগুলোর লোকাল স্টেট
  const [aimbot, setAimbot] = useState(false);
  const [esp, setEsp] = useState(false);
  const [bypass, setBypass] = useState(false);
  const [isEngineConnected, setIsEngineConnected] = useState(false);

  // WebSocket ইনস্ট্যান্স হোল্ড করার জন্য Ref
  const wsRef = useRef<WebSocket | null>(null);

  // ১. সেশন এবং WebSocket কানেকশন লাইফসাইকেল হ্যান্ডল করা
  useEffect(() => {
    if (isPending || !session) return;

    // Bun WebSocket ব্রিজের সাথে কানেক্ট করা হচ্ছে
    const ws = new WebSocket("ws://localhost:8080");
    wsRef.current = ws;

    ws.onopen = () => {
      setIsEngineConnected(true);
      // নিজেকে ফ্রন্ট-এন্ড ড্যাশবোর্ড হিসেবে আইডেন্টিফাই করা
      ws.send(
        JSON.stringify({ source: "frontend_dashboard", type: "handshake" }),
      );
    };

    ws.onclose = () => {
      setIsEngineConnected(false);
    };

    ws.onerror = () => {
      setIsEngineConnected(false);
    };

    // কম্পোনেন্ট আনমাউন্ট হলে সকেট ক্লোজ করা
    return () => {
      if (wsRef.current) wsRef.current.close();
    };
  }, [session, isPending]);

  // ২. সিকিউরিটি গার্ড: লোডিং এবং অথেন্টিকেশন চেক
  if (isPending) {
    return (
      <div className="flex h-[80vh] items-center justify-center gap-3 font-mono text-cyan-400">
        <Loader2 className="h-5 w-5 animate-spin" /> LOADING SECURITY MATRIX...
      </div>
    );
  }

  if (!session) {
    router.push("/login");
    return null;
  }

  // ৩. রিয়েল-টাইমে সকেটে কমান্ড পাঠানোর ফাংশন
  const sendCommandToBridge = (commandName: string, value: boolean) => {
    if (wsRef.current && wsRef.current.readyState === WebSocket.OPEN) {
      wsRef.current.send(
        JSON.stringify({
          source: "frontend_dashboard",
          command: commandName,
          value: value,
        }),
      );
    } else {
      toast.error("Bridge Connection Offline. Run 'bun server.ts' first!", {
        icon: <span>⚠️</span>,
      });
    }
  };

  // ৪. টগল হ্যান্ডলারসমূহ (ফিচার অন/অফ এবং টোস্ট নোটিফিকেশন)
  const toggleFeature = (
    feature: string,
    currentState: boolean,
    setState: Function,
    successMsg: string,
    disableMsg: string,
    iconStr: string,
  ) => {
    const nextState = !currentState;
    setState(nextState);
    sendCommandToBridge(feature, nextState);

    if (nextState) {
      toast.success(successMsg, { icon: <span>{iconStr}</span> });
    } else {
      toast.info(disableMsg, { icon: <span>❄️</span> });
    }
  };

  const handleLogout = async () => {
    await authClient.signOut({
      fetchOptions: {
        onSuccess: () => {
          toast.info("Terminal Session Terminated.");
          router.push("/login");
        },
      },
    });
  };

  return (
    <div className="relative w-full py-6">
      {/* মুভিং পার্টিক্যাল ব্যাকগ্রাউন্ড */}
      <ParticlesBackground />

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* বাম দিকের সেকশন: ইউজার ও সিস্টেম স্ট্যাটাস প্যানেল */}
        <div className="space-y-6 lg:col-span-1">
          <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl">
            <h2 className="mb-4 font-mono text-sm tracking-wider text-cyan-500/60 uppercase">
              Operator Identity
            </h2>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-lg font-bold text-neutral-200">
                  {session.user.name}
                </p>
                <p className="font-mono text-xs text-neutral-500">
                  {session.user.email}
                </p>
              </div>
              <button
                onClick={handleLogout}
                className="cursor-pointer rounded-xl border border-white/5 bg-slate-950/60 p-2.5 text-neutral-400 transition-all hover:border-red-500/30 hover:text-red-400"
                title="Logout Session">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl">
            <h2 className="mb-4 font-mono text-sm tracking-wider text-cyan-500/60 uppercase">
              System Telemetry
            </h2>
            <div className="space-y-4 font-mono text-xs">
              <div className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/40 p-2.5">
                <span className="flex items-center gap-2 text-neutral-400">
                  <Network className="h-3.5 w-3.5" /> Bun Bridge
                </span>
                <span
                  className={`font-bold ${isEngineConnected ? "animate-pulse text-cyan-400" : "text-red-500"}`}>
                  {isEngineConnected ? "ONLINE" : "OFFLINE"}
                </span>
              </div>
              <div className="flex items-center justify-between rounded-xl border border-white/5 bg-slate-950/40 p-2.5">
                <span className="flex items-center gap-2 text-neutral-400">
                  <Cpu className="h-3.5 w-3.5" /> Vector Latency
                </span>
                <span className="font-bold text-cyan-400">1.2ms</span>
              </div>
            </div>
          </div>
        </div>

        {/* ডান দিকের সেকশন: মূল চিট কন্ট্রোল ভেক্টরসমূহ */}
        <div className="space-y-4 lg:col-span-2">
          <div className="rounded-2xl border border-cyan-500/10 bg-slate-900/40 p-6 shadow-xl backdrop-blur-xl">
            <h2 className="mb-6 font-mono text-sm tracking-wider text-cyan-500/60 uppercase">
              Injection Vectors
            </h2>

            <div className="space-y-4">
              {/* ১. Aim-Assist Vector */}
              <div
                onClick={() =>
                  toggleFeature(
                    "aimbot",
                    aimbot,
                    setAimbot,
                    "Lethal Aim-Assist Vector Locked!",
                    "Aim-Assist Core Deactivated.",
                    "🎯",
                  )
                }
                className={`group flex transform cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-500 ease-out select-none hover:-translate-y-0.5 hover:scale-[1.01] ${
                  aimbot ?
                    "border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  : "border-white/5 bg-slate-950/40 hover:border-cyan-500/30"
                }`}>
                <div className="flex items-center gap-4">
                  <div
                    className={`rounded-lg border p-3 transition-all duration-500 ${aimbot ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-white/10 bg-white/5 text-neutral-400 group-hover:text-cyan-400"}`}>
                    <Target className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-200 transition-colors group-hover:text-cyan-300">
                      Lethal Aim-Assist
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-neutral-500">
                      Real-time UDP head-coordinate override
                    </p>
                  </div>
                </div>
                <div
                  className={`rounded-full border p-2 transition-all duration-500 ${aimbot ? "rotate-90 bg-cyan-400 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.4)]" : "border-white/5 bg-neutral-800 text-neutral-400"}`}>
                  <Power className="h-4 w-4" />
                </div>
              </div>

              {/* ২. Perception ESP Vector */}
              <div
                onClick={() =>
                  toggleFeature(
                    "esp",
                    esp,
                    setEsp,
                    "Perception Framework Active!",
                    "Perception Framework Set To Sleep.",
                    "👁️",
                  )
                }
                className={`group flex transform cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-500 ease-out select-none hover:-translate-y-0.5 hover:scale-[1.01] ${
                  esp ?
                    "border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  : "border-white/5 bg-slate-950/40 hover:border-cyan-500/30"
                }`}>
                <div className="flex items-center gap-4">
                  <div
                    className={`rounded-lg border p-3 transition-all duration-500 ${esp ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-white/10 bg-white/5 text-neutral-400 group-hover:text-cyan-400"}`}>
                    <Eye className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-200 transition-colors group-hover:text-cyan-300">
                      Perception ESP
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-neutral-500">
                      Extract Protobuf boundary metadata streams
                    </p>
                  </div>
                </div>
                <div
                  className={`rounded-full border p-2 transition-all duration-500 ${esp ? "rotate-90 bg-cyan-400 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.4)]" : "border-white/5 bg-neutral-800 text-neutral-400"}`}>
                  <Power className="h-4 w-4" />
                </div>
              </div>

              {/* ৩. Anti-Cheat Bypass Vector */}
              <div
                onClick={() =>
                  toggleFeature(
                    "bypass",
                    bypass,
                    setBypass,
                    "Aegis Anti-Detection Matrix Online!",
                    "Aegis Guard Placed On Standby.",
                    "🛡️",
                  )
                }
                className={`group flex transform cursor-pointer items-center justify-between rounded-xl border p-4 transition-all duration-500 ease-out select-none hover:-translate-y-0.5 hover:scale-[1.01] ${
                  bypass ?
                    "border-cyan-400 bg-cyan-950/20 shadow-[0_0_20px_rgba(6,182,212,0.2)]"
                  : "border-white/5 bg-slate-950/40 hover:border-cyan-500/30"
                }`}>
                <div className="flex items-center gap-4">
                  <div
                    className={`rounded-lg border p-3 transition-all duration-500 ${bypass ? "border-cyan-400 bg-cyan-500/20 text-cyan-400" : "border-white/10 bg-white/5 text-neutral-400 group-hover:text-cyan-400"}`}>
                    <ShieldAlert className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-bold text-neutral-200 transition-colors group-hover:text-cyan-300">
                      Aegis Jitter Guard
                    </h3>
                    <p className="mt-0.5 font-mono text-xs text-neutral-500">
                      Inject dynamic latency deviations to mimic humans
                    </p>
                  </div>
                </div>
                <div
                  className={`rounded-full border p-2 transition-all duration-500 ${bypass ? "rotate-90 bg-cyan-400 text-slate-950 shadow-[0_0_10px_rgba(6,182,212,0.4)]" : "border-white/5 bg-neutral-800 text-neutral-400"}`}>
                  <Power className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
