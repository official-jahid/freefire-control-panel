# 🤖 REGIX Core v2.0 - Agent Architecture & Orchestration

This document outlines the autonomous background actors, state workers, and specialized processing agents that orchestrate the telemetry, routing, and manipulation pipelines within the REGIX Core network ecosystem.

---

## 🱔 Agent Overview

REGIX Core breaks away from linear execution by dividing network sniffing, payload transformation, and state synchronizations into **4 distinct, isolated agents**.

### 🦅 01. Ingress Capture Agent (C++ Native Worker)

- **Role:** Raw Network Sniffer & Packet Filter.
- **Responsibility:**
  - Permanently binds to the local Network Interface Card (NIC) via the `Npcap` kernel driver.
  - Asynchronously scans inbound and outbound network pipelines.
  - Applies a strict BPF (Berkeley Packet Filter) to isolate the game's official destination IPs and target UDP ports, completely dropping non-relevant systemic traffic.
- **Telemetry Output:** Forwards filtered raw binary arrays directly to the _Vector Injection Agent_ via shared memory buffers.

### 🎭 02. Phantom Vector Agent (Payload Transformation Worker)

- **Role:** Packet Cryptanalyst & Payload Injector.
- **Responsibility:**
  - Listens for incoming buffers from the _Ingress Capture Agent_.
  - Parses highly compressed dynamic byte arrays (`Protobuf` schemas).
  - Extracts enemy positional coordinate structures (`X, Y, Z` vectors).
  - When the global trigger state is active, it intercepts out-bound coordinates, recalibrates the targeting trajectory vector, and performs binary array swapping before transmission.

### 🌐 03. Glacial Bridge Agent (Bun / TypeScript State Manager)

- **Role:** Central Communication Hub & Event Distributor.
- **Responsibility:**
  - Hosts the ultra-fast native WebSocket interface using `Bun.serve`.
  - Maintains the active socket lifecycle state across the system.
  - Acts as the transactional bridge: captures asynchronous user interface actions from the Next.js frontend, performs runtime validation, and instantly pushes downstream signals into the native C++ client core.
- **State Control:** Manages in-memory token buffers for live session flags without disk I/O interference.

### 🛡️ 04. Aegis Jitter Agent (Behavioral Mimicry & Anti-Detection)

- **Role:** Packet Timestamp Humanizer.
- **Responsibility:**
  - Counters server-side machine learning telemetry (Server-Side Anti-Cheat).
  - Instead of letting the _Phantom Vector Agent_ inject modified payloads instantly at mechanical rates, the _Aegis Agent_ introduces artificial microscopic delay variations (Micro-Jitter).
  - Simulates human-like latency graphs and erratic angular movement deltas inside outgoing packets, drastically flattening behavioral telemetry spikes on the destination cloud server.

---

## ⚙️ Inter-Agent Communication Matrix

| Source Agent              | Destination Agent    | Protocol / Medium      | Payload Content                             |
| :------------------------ | :------------------- | :--------------------- | :------------------------------------------ |
| **Glacial Bridge (Bun)**  | C++ Core Client      | WebSocket (`ws://`)    | Configuration toggles (`aimbot: true`)      |
| **Ingress Capture (C++)** | Phantom Vector (C++) | Shared Pointer Buffers | Filtered Raw Binary Data Blocks             |
| **Aegis Jitter (C++)**    | Phantom Vector (C++) | Inline Callbacks       | Dynamically calculated latency offsets (ms) |
| **C++ Core Client**       | Glacial Bridge (Bun) | WebSocket (`ws://`)    | Telemetry health packets (Ping, drop-rate)  |

---

## 🚨 Error & Crash Recovery Policies

- **Heartbeat Severance:** If the connection between the _C++ Core Client_ and the _Glacial Bridge Agent_ fails, the _Glacial Bridge_ instantly drops the global state variables to safe levels and instructs the Next.js UI to trigger a critical `react-toastify` warning panel.
- **Ingress Panic Mode:** In the event of network congestion or buffer overflow inside the _Ingress Capture Agent_, all ongoing packet modification protocols instantly halt. The agent switches to clean pass-through routing to ensure your network connection does not crash.
