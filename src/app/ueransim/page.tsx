"use client";
import { useState, useEffect, useRef } from "react";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

export default function UERANSIMPage() {
  const [coreStatus, setCoreStatus] = useState<
    "stopped" | "starting" | "running" | "stopping" | "error"
  >("stopped");
  const [gnbStatus, setGnbStatus] = useState<
    "stopped" | "starting" | "running" | "stopping" | "error"
  >("stopped");
  const [ueStatus, setUeStatus] = useState<
    "stopped" | "starting" | "running" | "stopping" | "error"
  >("stopped");

  const [logs, setLogs] = useState<string[]>([]);
  const [command, setCommand] = useState("");
  const [commandHistory, setCommandHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState(-1);
  // System Logs now only shows frontend-added logs; removed backend log state and filtering
  const logsRef = useRef<HTMLDivElement>(null);
  const commandInputRef = useRef<HTMLInputElement>(null);

  const ranType = "ueransim";
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";
  const [userId, setUserId] = useState("");

  // Separate busy flags per component
  const [isCoreBusy, setIsCoreBusy] = useState(false);
  const [isGnbBusy, setIsGnbBusy] = useState(false);
  const [isUeBusy, setIsUeBusy] = useState(false);
  const [isDeletingUser, setIsDeletingUser] = useState(false);

  const USER_ID_STORAGE = "5g-dashboard-user-id";
  // User ID is now created by the server via POST /api/users
  const ensureUserId = async (): Promise<string> => {
    if (userId) return userId;

    // Try restore from localStorage
    try {
      const stored = localStorage.getItem(USER_ID_STORAGE);
      if (stored) {
        setUserId(stored);
        return stored;
      }
    } catch {
      // ignore storage errors
    }

    // Create on server
    try {
      const res = await fetch(`${API_BASE}/api/users`, { method: "POST" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const uid = data?.user_id as string | undefined;
      if (uid && typeof uid === "string") {
        try { localStorage.setItem(USER_ID_STORAGE, uid); } catch {}
        setUserId(uid);
        return uid;
      }
    } catch {
      // silently fail, buttons will retry when invoked
    }
    return "";
  };

  // Initialize or restore user id on mount
  useEffect(() => {
    void ensureUserId();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    const logEntry = `[${timestamp}] ${message}`;
    setLogs((prev) => [...prev, logEntry]);
  };

  const scrollToBottom = () => {
    if (logsRef.current) {
      logsRef.current.scrollTop = logsRef.current.scrollHeight;
    }
  };

  useEffect(() => {
    scrollToBottom();
  }, [logs]);

  // Removed NF log filtering helpers; System Logs has no filtering now

  // Removed recompute effect and backend logs polling; System Logs is app events only

  // Poll individual component statuses
  useEffect(() => {
    if (!userId) return;
    let cancelled = false;

    const mapStatus = (s?: string): typeof coreStatus => {
      const v = (s || "").toLowerCase();
      if (v === "running") return "running";
      if (v === "starting" || v === "deploying") return "starting";
      if (v === "stopping") return "stopping";
      if (v === "error" || v === "unhealthy") return "error";
      return "stopped";
    };

    const poll = async () => {
      try {
        const [coreRes, gnbRes, ueRes] = await Promise.all([
          fetch(`${API_BASE}/api/users/${encodeURIComponent(userId)}/core/status`).catch(() => null),
          fetch(`${API_BASE}/api/users/${encodeURIComponent(userId)}/gnb/status`).catch(() => null),
          fetch(`${API_BASE}/api/users/${encodeURIComponent(userId)}/ue/status`).catch(() => null),
        ]);

        if (!cancelled && coreRes && coreRes.ok) {
          const data = await coreRes.json();
          const s = data?.core_status?.status ?? data?.status;
          setCoreStatus(mapStatus(s));
        }
        if (!cancelled && gnbRes && gnbRes.ok) {
          const data = await gnbRes.json();
          const s = data?.gnb_status?.status ?? data?.status;
          setGnbStatus(mapStatus(s));
        }
        if (!cancelled && ueRes && ueRes.ok) {
          const data = await ueRes.json();
          const s = data?.ue_status?.status ?? data?.status;
          setUeStatus(mapStatus(s));
        }
      } catch {
        // ignore
      }
    };

    const id = setInterval(poll, 5000);
    poll();
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [API_BASE, userId]);

  // Core controls
  const startCore = async () => {
    const uid = await ensureUserId();
    if (!uid) return;
    setIsCoreBusy(true);
    setCoreStatus("starting");
    addLog(`Deploying 5G Core for ${uid}...`);

    try {
      const coreRes = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/core/deploy`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ config: {} }) }
      );
      const coreData = await coreRes.json();
      if (!coreRes.ok || coreData?.success !== true) {
        throw new Error(coreData?.error || coreData?.message || `Core deploy failed (HTTP ${coreRes.status})`);
      }
      addLog(coreData?.message || "Core deployed");
      setCoreStatus("running");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setCoreStatus("stopped");
    } finally {
      setIsCoreBusy(false);
    }
  };

  const stopCore = async () => {
    const uid = await ensureUserId();
    if (!uid) return;
    setIsCoreBusy(true);
    setCoreStatus("stopping");
    addLog(`Stopping 5G Core for ${uid}...`);
    try {
      const res = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/core/destroy`,
        { method: "POST" }
      );
      const data = await res.json();
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.error || data?.message || "Core destroy failed");
      }
      addLog(data?.message || "Core destroyed");
      setCoreStatus("stopped");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setCoreStatus("stopped");
    } finally {
      setIsCoreBusy(false);
    }
  };

  // gNodeB controls
  const startGnb = async () => {
    const uid = await ensureUserId();
    if (!uid || coreStatus !== "running") return;
    setIsGnbBusy(true);
    setGnbStatus("starting");
    addLog(`Deploying gNodeB for ${uid}...`);
    try {
      const gnbRes = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/gnb/deploy`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ config: {} }) }
      );
      const gnbData = await gnbRes.json();
      if (!gnbRes.ok || gnbData?.success !== true) {
        throw new Error(gnbData?.error || gnbData?.message || `gNB deploy failed (HTTP ${gnbRes.status})`);
      }
      addLog(gnbData?.message || "gNodeB deployed");
      setGnbStatus("running");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setGnbStatus("stopped");
    } finally {
      setIsGnbBusy(false);
    }
  };

  const stopGnb = async () => {
    const uid = await ensureUserId();
    if (!uid) return;
    setIsGnbBusy(true);
    setGnbStatus("stopping");
    addLog(`Stopping gNodeB for ${uid}...`);
    try {
      const res = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/gnb/destroy`,
        { method: "POST" }
      );
      const data = await res.json();
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.error || data?.message || "gNB destroy failed");
      }
      addLog(data?.message || "gNodeB destroyed");
      setGnbStatus("stopped");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setGnbStatus("stopped");
    } finally {
      setIsGnbBusy(false);
    }
  };

  // UE controls
  const startUe = async () => {
    const uid = await ensureUserId();
    if (!uid || gnbStatus !== "running") return;
    setIsUeBusy(true);
    setUeStatus("starting");
    addLog(`Deploying UE for ${uid}...`);
    try {
      const ueRes = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/ue/deploy`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ config: {} }) }
      );
      const ueData = await ueRes.json();
      if (!ueRes.ok || ueData?.success !== true) {
        throw new Error(ueData?.error || ueData?.message || `UE deploy failed (HTTP ${ueRes.status})`);
      }
      addLog(ueData?.message || "UE deployed");
      setUeStatus("running");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setUeStatus("stopped");
    } finally {
      setIsUeBusy(false);
    }
  };

  const stopUe = async () => {
    const uid = await ensureUserId();
    if (!uid) return;
    setIsUeBusy(true);
    setUeStatus("stopping");
    addLog(`Stopping UE for ${uid}...`);
    try {
      const res = await fetch(
        `${API_BASE}/api/users/${encodeURIComponent(uid)}/ue/destroy`,
        { method: "POST" }
      );
      const data = await res.json();
      if (!res.ok || data?.success !== true) {
        throw new Error(data?.error || data?.message || "UE destroy failed");
      }
      addLog(data?.message || "UE destroyed");
      setUeStatus("stopped");
    } catch (err: any) {
      addLog(`Error: ${err?.message || String(err)}`);
      setUeStatus("stopped");
    } finally {
      setIsUeBusy(false);
    }
  };

  // Delete user: destroy env, clear local storage, reset state
  const deleteUser = async () => {
    // Don't create a new user here; use current/localStorage only
    const current = userId || (() => { try { return localStorage.getItem(USER_ID_STORAGE) || ""; } catch { return ""; } })();
    if (!current) return;
    if (!window.confirm(`Delete user '${current}' and destroy environment?`)) return;

    setIsDeletingUser(true);
    addLog(`Deleting user ${current}...`);
    try {
      // Best-effort full destroy on backend
      await fetch(`${API_BASE}/api/users/${encodeURIComponent(current)}/destroy`, { method: "POST" }).catch(() => undefined);
    } finally {
      try { localStorage.removeItem(USER_ID_STORAGE); } catch {}
      setUserId("");
      setCoreStatus("stopped");
      setGnbStatus("stopped");
      setUeStatus("stopped");
      addLog(`User ${current} deleted`);
      setIsDeletingUser(false);
    }
  };

  const executeCommand = async () => {
    if (!command.trim()) return;
    const cmd = command.trim();
    setCommandHistory((prev) => [...prev, cmd]);
    setHistoryIndex(-1);

    try {
      const uid = await ensureUserId();
      switch (cmd.toLowerCase()) {
        case "status": {
          // Aggregate status
          const res = await fetch(
            `${API_BASE}/api/users/${encodeURIComponent(uid)}/status`
          );
          const data = await res.json();
          if (res.ok && data?.success) {
            const overall = data.overall_status;
            addLog(`Status: ${overall}`);
          } else {
            addLog(`Status error: ${data?.error || data?.message || "Unknown"}`);
          }
          break;
        }
        case "logs": {
          // System Logs no longer fetches backend logs
          addLog("System Logs show only application events");
          break;
        }
        case "clear":
          setLogs([]);
          break;
        case "restart":
          // Orchestrated restart in dependency order
          if (ueStatus === "running") await stopUe();
          if (gnbStatus === "running") await stopGnb();
          await stopCore();
          await startCore();
          break;
        case "help":
          addLog("Available commands: status, clear, restart");
          break;
        default:
          addLog(`Unknown command: ${cmd}`);
      }
    } finally {
      setCommand("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      executeCommand();
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (commandHistory.length > 0) {
        const newIndex = historyIndex + 1;
        if (newIndex < commandHistory.length) {
          setHistoryIndex(newIndex);
          setCommand(commandHistory[commandHistory.length - 1 - newIndex]);
        }
      }
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIndex > 0) {
        const newIndex = historyIndex - 1;
        setHistoryIndex(newIndex);
        setCommand(commandHistory[commandHistory.length - 1 - newIndex]);
      } else if (historyIndex === 0) {
        setHistoryIndex(-1);
        setCommand("");
      }
    }
  };

  const StatusBadge = ({ status }: { status: typeof coreStatus }) => (
    <div
      className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
        status === "running"
          ? "bg-green-600 text-white"
          : status === "starting" || status === "stopping"
            ? "bg-yellow-600 text-white"
            : status === "error"
              ? "bg-red-600 text-white"
              : "bg-gray-600 text-white"
      }`}
    >
      <span
        className={`h-2.5 w-2.5 rounded-full ${
          status === "running"
            ? "bg-green-300 animate-pulse"
            : status === "starting" || status === "stopping"
              ? "bg-yellow-300 animate-pulse"
              : status === "error"
                ? "bg-red-300"
                : "bg-gray-300"
        }`}
      />
      {status === "running"
        ? "Running"
        : status === "starting"
          ? "Starting..."
          : status === "stopping"
            ? "Stopping..."
            : status === "error"
              ? "Error"
              : "Stopped"}
    </div>
  );

  return (
    <DashboardLayout>
      <div className="space-y-6">
        {/* Header - Always Blue */}
        <div className="bg-gradient-to-r from-blue-600 to-blue-700 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">OAI 5G Core</h1>
              <p className="text-blue-100 mt-2">
                RAN Type:{" "}
                <span className="text-xl font-bold">
                  {ranType.toUpperCase()}
                </span>
              </p>
            </div>

            {/* User ID on right with Delete button below */}
            <div className="flex flex-col items-end gap-2">
              <div className="text-2xl font-bold text-blue-100">
                User ID:{" "}
                <span className="font-mono bg-white/10 px-2 py-0.5 rounded">
                  {userId || "assigning..."}
                </span>
              </div>
              <button
                onClick={deleteUser}
                disabled={!userId || isDeletingUser}
                className="text-xl font-bold inline-flex items-center px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 disabled:bg-red-800/50"
                title={!userId ? "No user to delete" : undefined}
              >
                {isDeletingUser ? "Deleting..." : "Delete User"}
              </button>
            </div>
          </div>
        </div>

        {/* Controls: Core, gNodeB, UE */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Core Card */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                5G Core
              </h3>
              <StatusBadge status={coreStatus} />
            </div>
            <div className="flex gap-2">
              {coreStatus !== "running" ? (
                <button
                  onClick={startCore}
                  disabled={isCoreBusy}
                  className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                >
                  Start Core
                </button>
              ) : (
                <button
                  onClick={stopCore}
                  disabled={isCoreBusy}
                  className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                >
                  Stop Core
                </button>
              )}
            </div>
          </div>

          {/* gNodeB Card */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                gNodeB (UERANSIM)
              </h3>
              <StatusBadge status={gnbStatus} />
            </div>
            <div className="flex gap-2">
              {gnbStatus !== "running" ? (
                <button
                  onClick={startGnb}
                  disabled={isGnbBusy || coreStatus !== "running"}
                  className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                  title={
                    coreStatus !== "running"
                      ? "Start 5G Core first"
                      : undefined
                  }
                >
                  Start gNodeB
                </button>
              ) : (
                <button
                  onClick={stopGnb}
                  disabled={isGnbBusy}
                  className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                >
                  Stop gNodeB
                </button>
              )}
            </div>
          </div>

          {/* UE Card */}
          <div className="rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm border border-gray-200/50 dark:border-gray-700/50">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-semibold text-gray-900 dark:text-white">
                UE (UERANSIM)
              </h3>
              <StatusBadge status={ueStatus} />
            </div>
            <div className="flex gap-2">
              {ueStatus !== "running" ? (
                <button
                  onClick={startUe}
                  disabled={isUeBusy || gnbStatus !== "running"}
                  className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                  title={
                    gnbStatus !== "running"
                      ? "Start gNodeB first"
                      : undefined
                  }
                >
                  Start UE
                </button>
              ) : (
                <button
                  onClick={stopUe}
                  disabled={isUeBusy}
                  className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all"
                >
                  Stop UE
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Main Content Grid - No borders */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Logs Window */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">System Logs</h2>
              <div className="flex items-center gap-3">
                {/* Removed filtering badge and logic */}
                <button
                  onClick={() => {
                    setLogs([]);
                  }}
                  className="text-sm text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-200"
                >
                  Clear Logs
                </button>
              </div>
            </div>

            <div className="flex-1 rounded-lg bg-gray-900 dark:bg-gray-800 p-4 font-mono text-sm text-white min-h-[500px] max-h-[500px] overflow-hidden flex flex-col">
              <div
                ref={logsRef}
                className="flex-1 overflow-y-auto space-y-1"
              >
                {logs.length === 0 ? (
                  <div className="text-gray-400 italic">
                    No logs yet. Start the core or run actions to see events.
                  </div>
                ) : (
                  logs.map((log, index) => (
                    <div
                      key={index}
                      className={`${
                        log.includes("successfully") ||
                        log.toLowerCase().includes("running")
                          ? "text-green-400"
                          : log.toLowerCase().includes("error") || log.toLowerCase().includes("failed")
                            ? "text-red-400"
                            : log.toLowerCase().includes("warning") ||
                                log.includes("Stopping")
                              ? "text-yellow-400"
                              : log.startsWith("[") && log.includes("$")
                                ? "text-blue-400"
                                : "text-gray-300"
                      }`}
                    >
                      {log}
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Command Input Window */}
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                Command Interface
              </h2>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Type &apos;help&apos; for available commands
              </p>
            </div>

            <div className="flex-1 rounded-lg bg-gray-900 dark:bg-gray-800 font-mono text-sm text-white min-h-[500px] max-h-[500px] flex flex-col">
              {/* Command History Display */}
              <div className="flex-1 p-4 overflow-y-auto space-y-1">
                {commandHistory.map((cmd, index) => (
                  <div key={index} className="text-blue-400">
                    $ {cmd}
                  </div>
                ))}
              </div>

              {/* Command Input */}
              <div className="border-t border-gray-700 p-4">
                <div className="flex items-center">
                  <span className="text-green-400 mr-2">$</span>
                  <input
                    ref={commandInputRef}
                    type="text"
                    value={command}
                    onChange={(e) => setCommand(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Enter command... (status | logs | clear | restart)"
                    className="flex-1 bg-transparent text-white placeholder-gray-400 outline-none"
                    autoFocus
                  />
                  <button
                    onClick={executeCommand}
                    disabled={!command.trim()}
                    className="ml-2 rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white disabled:bg-gray-600 disabled:text-gray-400 hover:bg-blue-700"
                  >
                    Execute
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Network Functions Status */}
        {coreStatus === "running" && (
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Network Functions Status
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { name: "AMF", status: "active", description: "Access and Mobility Management" },
                { name: "SMF", status: "active", description: "Session Management" },
                { name: "UPF", status: "active", description: "User Plane Function" },
                { name: "AUSF", status: "active", description: "Authentication Server" },
                { name: "UDM", status: "active", description: "Unified Data Management" },
                { name: "PCF", status: "active", description: "Policy Control" },
                { name: "NRF", status: "active", description: "Network Repository" },
                { name: ranType.toUpperCase(), status: "active", description: "Radio Access Network" },
              ].map((nf) => (
                <div key={nf.name} className="rounded-lg bg-white dark:bg-gray-800 p-4 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">{nf.name}</h4>
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  </div>
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs text-gray-600 dark:text-gray-400">{nf.description}</p>
                    <button
                      onClick={() => {
                        addLog(`View Logs clicked for ${nf.name} — System Logs show only app events`);
                      }}
                      className="text-xs inline-flex items-center px-2 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 whitespace-nowrap"
                    >
                      View Logs
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}
