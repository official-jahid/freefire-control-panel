# 📑 REGIX Core v2.0 - Feature List & Technical Specifications

REGIX Core is an advanced, high-performance Full-Stack Network Proxy Interception and Manipulation framework. It combines low-level native packet processing with a modern, ice-cold visual control panel to route, filter, and alter real-time UDP/TCP data traffic with sub-millisecond latencies.

---

## ⚡ 1. Core Network Engine (C++ / Native Layer)

- **Zero-Memory Footprint:** Operates strictly at the network layer without reading, modifying, or injecting code into the client application’s runtime memory (RAM), bypassing standard client-side signature scans.
- **Kernel-Level Packet Interception:** Integrated with `Npcap` / `libpcap` libraries for direct raw packet capturing from the Network Interface Card (NIC).
- **Asynchronous Multi-Threaded Loop:** Dedicated high-priority network thread handles packet serialization/deserialization concurrently to eliminate jitter and packet loss.
- **Bitwise Binary Parsing:** Highly optimized vector modification logic using `nlohmann/json` and bitwise parsers to alter real-time coordinate data inside Protocol Buffers (`Protobuf`) payloads on the fly.
- **Native WebSocket Client:** Powered by `IXWebSocket` with auto-reconnection algorithms to maintain a steady pipeline with the local bridge server.

## 🚀 2. Ultra-Fast Bridge Server (Bun / TypeScript Layer)

- **Next-Gen Runtime Acceleration:** Powered by **Bun (JavaScriptCore Engine)**, providing up to 4x faster execution times for network I/O compared to traditional Node.js.
- **Native WebSocket Architecture:** Leverages `Bun.serve` built-in WebSockets to guarantee ultra-low latency (~1ms) event broadcasting between the UI and the native C++ client.
- **Native TypeScript Compilation:** Direct zero-overhead execution of `.ts` source files without requiring complex build configurations or intermediate bundling steps.
- **Isolated State Management:** Keeps runtime variables (toggles, feature flags) strictly in-memory (RAM) for fast access and zero persistence overhead.

## ❄️ 3. "Cold Blooded" Frontend Dashboard (Next.js / UI Layer)

- **Premium Cyan Ice Aesthetics:** Cyberpunk-inspired dark-mode UI styling based on a customized slate, cyan, and deep-blue color palette.
- **HTML5 Canvas Particle Background:** A custom, resource-efficient canvas engine that renders floating ambient ice crystals with zero CPU throttling.
- **Fluid Glassmorphism & Micro-Interactions:** Smooth 3D structural hover animations (`scale`, `translate`) and subtle glowing neon border-shadow filters built natively with Tailwind CSS.
- **Reactive State Controls:** Custom interactive switch components that map seamlessly to backend toggles, styled cleanly using `shadcn/ui` and `lucide-react` graphics.

## 🔒 4. Authentication & Security Matrix

- **Standalone Bun SQLite Database:** Uses `bun:sqlite` to manage a secure database file (`auth.db`) embedded directly inside the project folder—requiring zero external database engine setups.
- **Better Auth Integration:** Hardened authentication framework handling cryptographically hashed passwords, secure login forms, and server-side session management.
- **Type-Safe Form Validation:** Front-end inputs validated strictly via `react-hook-form` paired with a robust `Zod` schema declaration layer to catch anomalies before server-side round-trips.

## 📢 5. Diagnostics & UX Feedback

- **Real-Time Toast Alerts:** Complete deployment of `react-toastify` to broadcast instant system notifications (e.g., Engine Connection Handshakes, Activation Successes, Network Timeouts).
- **Heartbeat Monitor:** Active telemetry logging to showcase live connection state, backend status, and frame-rate diagnostics directly on the panel.
- **Network Traffic Visualizer:** Real-time packet inspection and visualization tool displaying live UDP/TCP data streams, payload sizes, and protocol statistics with interactive filtering capabilities.
- **Error Tracking & Logging:** Integrated error handling middleware with structured JSON logging for debugging network anomalies, authentication failures, and engine exceptions.
