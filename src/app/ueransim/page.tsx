"use client";
import { useState, useEffect, useRef, useMemo } from "react";
import ThemedDropdown from "@/components/ThemedDropdown";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { TermTooltip } from "@/components/ui/TermTooltip";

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

  // UE metadata
  const [ueTunnelIp, setUeTunnelIp] = useState<string | null>(null);
  const [ueTunnelIps, setUeTunnelIps] = useState<string[]>([]);
  const [ueName, setUeName] = useState<string | null>(null); // backward compat
  const [ueTunnelInterface, setUeTunnelInterface] = useState<string | null>(null);
  const [ueImsi, setUeImsi] = useState<string | null>(null);

  // System logs (app events)
  const [logs, setLogs] = useState<string[]>([]);
  const logsRef = useRef<HTMLDivElement>(null);

  const ranType = "ueransim";
  const API_BASE = process.env.NEXT_PUBLIC_API_BASE_URL || "http://localhost:5000";
  const [userId, setUserId] = useState("");

  // Busy flags
  const [isCoreBusy, setIsCoreBusy] = useState(false);
  const [isGnbBusy, setIsGnbBusy] = useState(false);
  const [isUeBusy, setIsUeBusy] = useState(false);
  const [isDeletingUser, setIsDeletingUser] = useState(false);
  const [isUserIdLoading, setIsUserIdLoading] = useState(false);

  // Core NF health/IP state
  const [nfHealth, setNfHealth] = useState<Record<string, any>>({});
  const [nfIps, setNfIps] = useState<Record<string, any>>({});
  const [isCheckingHealth, setIsCheckingHealth] = useState(false);
  const expectedNfs = [
    { key: "AMF", description: "Access and Mobility Management" },
    { key: "SMF", description: "Session Management" },
    { key: "UPF", description: "User Plane Function" },
    { key: "AUSF", description: "Authentication Server" },
    { key: "UDM", description: "Unified Data Management" },
    { key: "UDR", description: "User Data Repository" },
    { key: "NRF", description: "Network Repository" },
    { key: "MYSQL", description: "" },
  ];
  const allNfHealthy = useMemo(() => {
    if (!expectedNfs.length) return false;
    return expectedNfs.every((nf) => {
      const info = nfHealth[nf.key];
      if (!info) return false;
      const running = info?.running === true || String(info?.status || "").toLowerCase() === "running";
      const healthRaw = info?.health;
      const healthy = typeof healthRaw === "boolean" ? healthRaw : String(healthRaw || "").toLowerCase() === "healthy";
      return running && healthy;
    });
  }, [nfHealth]);

  // Core NF log target (UI select on core card)
  const [nfLogTarget, setNfLogTarget] = useState<string>("ALL");
  const nfLogOptions = [
    { value: "ALL", label: "All" },
    { value: "AMF", label: "AMF" },
    { value: "SMF", label: "SMF" },
    { value: "UPF", label: "UPF" },
    { value: "AUSF", label: "AUSF" },
    { value: "UDM", label: "UDM" },
    { value: "UDR", label: "UDR" },
    { value: "NRF", label: "NRF" },
    { value: "MYSQL", label: "MYSQL" },
  ];

  // UE start options
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");
  const [dnn, setDnn] = useState("oai");
  const dnnOptions = useMemo(() => {
    if (sst === "1") {
      return [
        { value: "oai", label: "oai" },
        { value: "openairinterface", label: "openairinterface" },
        { value: "default", label: "default" },
      ];
    } else if (sst === "2") {
      return [{ value: "critical", label: "critical" }];
    } else if (sst === "3") {
      return [{ value: "massive-iot", label: "massive-iot" }];
    }
    return [] as { value: string; label: string }[];
  }, [sst]);
  useEffect(() => {
    const valid = dnnOptions.map((o) => o.value);
    if (!valid.includes(dnn)) setDnn(dnnOptions[0]?.value || "");
  }, [sst, dnnOptions, dnn]);

  // SSE streaming modal state
  const [showLogModal, setShowLogModal] = useState(false);
  const [logStreamComponent, setLogStreamComponent] = useState<"core"|"gnb"|"ue"|null>(null);
  const [logStreamNf, setLogStreamNf] = useState<string>("ALL");
  const [logStreamLines, setLogStreamLines] = useState<string[]>([]);
  const [isStreamingLogs, setIsStreamingLogs] = useState(false);
  const [autoScrollStream, setAutoScrollStream] = useState(true);
  const logStreamRef = useRef<HTMLDivElement>(null);
  const eventSourceRef = useRef<EventSource|null>(null);
  // Ping (UE) SSE state
  const [showPingModal, setShowPingModal] = useState(false);
  const [pingTarget, setPingTarget] = useState<string>("");
  const [pingCount, setPingCount] = useState<number>(5);
  const [pingInterval, setPingInterval] = useState<number>(1);
  const [pingInterface, setPingInterface] = useState<string>("uesimtun0");
  const [pingLines, setPingLines] = useState<string[]>([]);
  // Persisted UE metadata storage keys
  const UE_META_STORAGE = { iface: 'ue-tunnel-interface', name: 'ue-name', ips: 'ue-tunnel-ips', imsi: 'ue-imsi' } as const;
  const [isPinging, setIsPinging] = useState(false);
  const [pingExitCode, setPingExitCode] = useState<number|null>(null);
  const pingEventSourceRef = useRef<EventSource|null>(null);
  const pingCompletedRef = useRef(false);

  // User ID management
  const USER_ID_STORAGE = "5g-dashboard-user-id";
  const ensureUserId = async (): Promise<string> => {
    if (userId) return userId;
    try {
      const stored = localStorage.getItem(USER_ID_STORAGE);
      if (stored) { setUserId(stored); return stored; }
    } catch {}
    try {
      setIsUserIdLoading(true);
      const res = await fetch(`${API_BASE}/api/users`, { method: "POST" });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = await res.json();
      const uid = data?.user_id as string | undefined;
      if (uid) { try { localStorage.setItem(USER_ID_STORAGE, uid); } catch {}; setUserId(uid); return uid; }
    } catch {} finally { setIsUserIdLoading(false); }
    return "";
  };
  useEffect(() => { void ensureUserId(); /* eslint-disable-line */ }, []);
  // Restore persisted UE tunnel metadata (if any) on first load
  useEffect(() => {
    try {
      const storedIface = localStorage.getItem(UE_META_STORAGE.iface);
      const storedName = localStorage.getItem(UE_META_STORAGE.name);
      const storedIps = localStorage.getItem(UE_META_STORAGE.ips);
      const storedImsi = localStorage.getItem(UE_META_STORAGE.imsi);
      if (storedIface && !ueTunnelInterface) setUeTunnelInterface(storedIface);
      if (storedName && !ueName) setUeName(storedName);
      if (storedIps && ueTunnelIps.length === 0) {
        const parsed = JSON.parse(storedIps);
        if (Array.isArray(parsed) && parsed.length) {
          setUeTunnelIps(parsed.filter(Boolean));
          setUeTunnelIp(parsed[0] || null);
        }
      }
      if (storedImsi && !ueImsi) setUeImsi(storedImsi);
    } catch {}
  // run only once
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // App log helper
  const addLog = (message: string) => {
    const timestamp = new Date().toLocaleTimeString();
    setLogs((prev) => [...prev, `[${timestamp}] ${message}`]);
  };
  const scrollToBottom = () => { if (logsRef.current) logsRef.current.scrollTop = logsRef.current.scrollHeight; };
  useEffect(() => { scrollToBottom(); }, [logs]);

  // Status polling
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
            setCoreStatus(mapStatus(data?.core_status?.status ?? data?.status));
        }
        if (!cancelled && gnbRes && gnbRes.ok) {
          const data = await gnbRes.json();
            setGnbStatus(mapStatus(data?.gnb_status?.status ?? data?.status));
        }
        if (!cancelled && ueRes && ueRes.ok) {
          const data = await ueRes.json();
            setUeStatus(mapStatus(data?.ue_status?.status ?? data?.status));
            // Attempt to extract UE tunnel/interface info from status response
            try {
              const u = data?.ue_status || data;
              if (u) {
                if (u.tunnel_interface && u.tunnel_interface !== ueTunnelInterface) {
                  setUeTunnelInterface(u.tunnel_interface); localStorage.setItem(UE_META_STORAGE.iface, u.tunnel_interface);
                }
                if (u.ue_name && u.ue_name !== ueName) {
                  setUeName(u.ue_name); localStorage.setItem(UE_META_STORAGE.name, u.ue_name);
                }
                const ips = Array.isArray(u.tunnel_ips) ? u.tunnel_ips.filter(Boolean) : (u.tunnel_ip ? [u.tunnel_ip] : []);
                if (ips.length && (ueTunnelIps.length === 0 || ips.join('|') !== ueTunnelIps.join('|'))) {
                  setUeTunnelIps(ips); setUeTunnelIp(ips[0]); localStorage.setItem(UE_META_STORAGE.ips, JSON.stringify(ips));
                }
                const imsiFromStatus = u.imsi || u.IMSI || (typeof u.supi === 'string' && u.supi.startsWith('imsi-') ? u.supi.slice(5) : null);
                if (imsiFromStatus && imsiFromStatus !== ueImsi) { setUeImsi(imsiFromStatus); localStorage.setItem(UE_META_STORAGE.imsi, imsiFromStatus); }
              }
            } catch {}
        }
      } catch {}
    };
    const id = setInterval(poll, 10000);
    poll();
    return () => { cancelled = true; clearInterval(id); };
  }, [API_BASE, userId]);

  // NF health/IP fetch
  const checkCoreNfHealth = async () => {
    const uid = await ensureUserId();
    if (!uid || coreStatus !== "running") return;
    setIsCheckingHealth(true);
    addLog("Checking 5G Core NF health & IPs...");
    try {
      const healthUrl = `${API_BASE}/api/users/${encodeURIComponent(uid)}/core/nfs/health`;
      const ipsUrl = `${API_BASE}/api/users/${encodeURIComponent(uid)}/core/ips`;
      const [healthRes, ipsRes] = await Promise.all([
        fetch(healthUrl).catch(() => null),
        fetch(ipsUrl).catch(() => null)
      ]);
      const mapCanonical = (name: string) => {
        const lower = name.toLowerCase();
        if (lower.includes("amf")) return "AMF";
        if (lower.includes("smf")) return "SMF";
        if (lower.includes("upf")) return "UPF";
        if (lower.includes("ausf")) return "AUSF";
        if (lower.includes("udm")) return "UDM";
        if (lower.includes("udr")) return "UDR";
        if (lower.includes("nrf")) return "NRF";
        if (lower.includes("mysql")) return "MYSQL";
        return name.toUpperCase();
      };
      if (healthRes) {
        const data = await healthRes.json();
        if (healthRes.ok && data?.success) {
          const normalized: Record<string, any> = {};
          Object.entries<any>(data?.nfs || {}).forEach(([name, info]) => {
            const canonical = mapCanonical(String(name));
            if (!normalized[canonical] || (info?.health === 'healthy' && normalized[canonical]?.health !== 'healthy')) normalized[canonical] = info;
          });
          setNfHealth(normalized);
          const running = data?.overall?.running_services ?? 0;
          const total = data?.overall?.total_services ?? Object.keys(normalized).length;
          addLog(`NF health mapped: ${Object.keys(normalized).join(', ')} | Running: ${running}/${total}`);
        } else addLog(`Health fetch error: ${data?.error || data?.message || healthRes.status}`);
      }
      if (ipsRes) {
        const dataIps = await ipsRes.json();
        if (ipsRes.ok && dataIps?.success) {
          const normalizedIps: Record<string, any> = {};
          Object.entries<any>(dataIps?.nfs || {}).forEach(([name, info]) => {
            const canonical = mapCanonical(String(name));
            normalizedIps[canonical] = info;
          });
          setNfIps(normalizedIps);
        } else addLog(`IPs fetch error: ${dataIps?.error || dataIps?.message || ipsRes.status}`);
      }
    } catch (e:any) {
      addLog(`Error: ${e?.message || String(e)}`);
    } finally { setIsCheckingHealth(false); }
  };
  useEffect(() => {
    if (coreStatus === "running" && Object.keys(nfHealth).length === 0 && !isCheckingHealth) void checkCoreNfHealth();
    if (coreStatus !== "running") { setNfHealth({}); setNfIps({}); }
  }, [coreStatus]);

  // Core controls
  const startCore = async () => {
    const uid = await ensureUserId(); if (!uid) return;
    setIsCoreBusy(true); setCoreStatus("starting"); addLog(`Deploying 5G Core for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/core/deploy`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ config: {} }) });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || `Core deploy failed (HTTP ${res.status})`);
      addLog(data?.message || "Core deployed"); setCoreStatus("running"); void checkCoreNfHealth();
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setCoreStatus("stopped"); } finally { setIsCoreBusy(false); }
  };
  const stopCore = async () => {
    const uid = await ensureUserId(); if (!uid) return;
    setIsCoreBusy(true); setCoreStatus("stopping"); addLog(`Stopping 5G Core for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/core/destroy`, { method: "POST" });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || "Core destroy failed");
      addLog(data?.message || "Core destroyed"); setCoreStatus("stopped");
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setCoreStatus("stopped"); } finally { setIsCoreBusy(false); }
  };

  // gNodeB controls
  const startGnb = async () => {
    const uid = await ensureUserId(); if (!uid || coreStatus !== "running" || !allNfHealthy) return;
    setIsGnbBusy(true); setGnbStatus("starting"); addLog(`Deploying gNodeB for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/gnb/deploy`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ config: {} }) });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || `gNB deploy failed (HTTP ${res.status})`);
      addLog(data?.message || "gNodeB deployed"); setGnbStatus("running");
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setGnbStatus("stopped"); } finally { setIsGnbBusy(false); }
  };
  const stopGnb = async () => {
    const uid = await ensureUserId(); if (!uid) return;
    setIsGnbBusy(true); setGnbStatus("stopping"); addLog(`Stopping gNodeB for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/gnb/destroy`, { method: "POST" });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || "gNB destroy failed");
      addLog(data?.message || "gNodeB destroyed"); setGnbStatus("stopped");
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setGnbStatus("stopped"); } finally { setIsGnbBusy(false); }
  };

  // UE controls
  const startUe = async () => {
    addLog(`UE start requested (DNN=${dnn}, SST=${sst}, SD=${sd})`);
    const uid = await ensureUserId(); if (!uid || gnbStatus !== "running") return;
    setIsUeBusy(true); setUeStatus("starting");
    const payload = { config: { dnn, sst, sd } }; addLog(`UE deploy payload: ${JSON.stringify(payload)}`); addLog(`Deploying UE for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/ue/deploy`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const data = await res.json();
      // addLog(`UE deploy response: ${JSON.stringify(data)}`);
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || `UE deploy failed (HTTP ${res.status})`);
      addLog(data?.message || "UE deployed"); setUeStatus("running");
      if (data?.tunnel_interface) { setUeTunnelInterface(data.tunnel_interface); try { localStorage.setItem(UE_META_STORAGE.iface, data.tunnel_interface); } catch {}; addLog(`UE tunnel interface: ${data.tunnel_interface}`); }
      if (data?.ue_name) { setUeName(data.ue_name); try { localStorage.setItem(UE_META_STORAGE.name, data.ue_name); } catch {}; addLog(`UE name: ${data.ue_name}`); }
      if (Array.isArray(data?.tunnel_ips)) {
        setUeTunnelIps(data.tunnel_ips.filter(Boolean));
        if (data.tunnel_ips.length) { setUeTunnelIp(data.tunnel_ips[0]); try { localStorage.setItem(UE_META_STORAGE.ips, JSON.stringify(data.tunnel_ips.filter(Boolean))); } catch {}; addLog(`UE tunnel IPs: ${data.tunnel_ips.join(', ')}`); }
      } else if (data?.tunnel_ip) { setUeTunnelIp(data.tunnel_ip); setUeTunnelIps([data.tunnel_ip]); try { localStorage.setItem(UE_META_STORAGE.ips, JSON.stringify([data.tunnel_ip])); } catch {}; addLog(`UE tunnel IP: ${data.tunnel_ip}`); }
      const imsiFromDeploy = data?.imsi || data?.IMSI || (typeof data?.supi === 'string' && data.supi.startsWith('imsi-') ? data.supi.slice(5) : null);
      if (imsiFromDeploy) { setUeImsi(imsiFromDeploy); try { localStorage.setItem(UE_META_STORAGE.imsi, imsiFromDeploy); } catch {}; addLog(`UE IMSI: ${imsiFromDeploy}`); }
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setUeStatus("stopped"); } finally { setIsUeBusy(false); }
  };
  const stopUe = async () => {
    const uid = await ensureUserId(); if (!uid) return;
    setIsUeBusy(true); setUeStatus("stopping"); addLog(`Stopping UE for ${uid}...`);
    try {
      const res = await fetch(`${API_BASE}/api/users/${encodeURIComponent(uid)}/ue/destroy`, { method: "POST" });
      const data = await res.json();
      if (!res.ok || data?.success !== true) throw new Error(data?.error || data?.message || "UE destroy failed");
      addLog(data?.message || "UE destroyed"); setUeStatus("stopped");
    } catch (e:any) { addLog(`Error: ${e?.message || String(e)}`); setUeStatus("stopped"); } finally { setIsUeBusy(false); }
  };

  // Delete user
  const deleteUser = async () => {
    const current = userId || (() => { try { return localStorage.getItem(USER_ID_STORAGE) || ""; } catch { return ""; } })();
    if (!current) return;
    if (!window.confirm(`Delete user '${current}' and destroy environment?`)) return;
    setIsDeletingUser(true); addLog(`Deleting user ${current}...`);
    try { await fetch(`${API_BASE}/api/users/${encodeURIComponent(current)}/destroy`, { method: "POST" }).catch(() => undefined); }
    finally {
      try { localStorage.removeItem(USER_ID_STORAGE); localStorage.removeItem(UE_META_STORAGE.iface); localStorage.removeItem(UE_META_STORAGE.name); localStorage.removeItem(UE_META_STORAGE.ips); localStorage.removeItem(UE_META_STORAGE.imsi); } catch {}
      setUserId(""); setCoreStatus("stopped"); setGnbStatus("stopped"); setUeStatus("stopped"); addLog(`User ${current} deleted`); setIsDeletingUser(false);
    }
  };

  // SSE streaming helpers
  const coreNfShortNameMap: Record<string,string> = { AMF:"oai-amf", SMF:"oai-smf", UPF:"oai-upf", AUSF:"oai-ausf", UDM:"oai-udm", UDR:"oai-udr", NRF:"oai-nrf", MYSQL:"mysql" };
  const buildStreamUrl = (component: "core"|"gnb"|"ue", nfCode: string) => {
    if (!userId) return null; const base = `${API_BASE}/api/users/${encodeURIComponent(userId)}/logs/stream`;
    const params = new URLSearchParams(); params.set("component", component);
    if (component === "core" && nfCode && nfCode !== "ALL") { params.set("nf", coreNfShortNameMap[nfCode] || nfCode.toLowerCase()); }
    return `${base}?${params.toString()}`;
  };
  const stopLogStreaming = () => { if (eventSourceRef.current) { eventSourceRef.current.close(); eventSourceRef.current = null; } setIsStreamingLogs(false); };
  const startLogStreaming = (component: "core"|"gnb"|"ue", nfCode: string) => {
    if (!userId) return; stopLogStreaming(); const url = buildStreamUrl(component, nfCode); if (!url) return;
    try {
      const es = new EventSource(url); eventSourceRef.current = es; setIsStreamingLogs(true); setLogStreamLines([]);
      es.onmessage = (ev) => { if (!ev.data) return; try { const parsed = JSON.parse(ev.data); const line = parsed.msg ?? ev.data; setLogStreamLines(p=>[...p,line]); } catch { setLogStreamLines(p=>[...p, ev.data]); } };
      es.addEventListener("error", () => { setLogStreamLines(p=>[...p, "<< stream error >>"]); });
      es.addEventListener("info", (ev:any) => { if (ev?.data) setLogStreamLines(p=>[...p, `INFO: ${ev.data}`]); });
    } catch (e:any) { setLogStreamLines(p=>[...p, `Failed to open stream: ${e?.message || e}`]); setIsStreamingLogs(false); }
  };
  const openLogModal = (component: "core"|"gnb"|"ue") => { setLogStreamComponent(component); setShowLogModal(true); if (component !== "core") setLogStreamNf("ALL"); startLogStreaming(component, component === "core" ? (nfLogTarget || logStreamNf) : "ALL"); };
  const closeLogModal = () => { stopLogStreaming(); setShowLogModal(false); };
  // Ping helpers
  const stopPing = () => { if (pingEventSourceRef.current) { pingEventSourceRef.current.close(); pingEventSourceRef.current = null; } setIsPinging(false); };
  const startPing = async () => {
    if (!userId || ueStatus !== 'running' || !pingTarget) return;
    stopPing();
    pingCompletedRef.current = false;
    setPingLines([]); setPingExitCode(null); setIsPinging(true);
    const params = new URLSearchParams();
    params.set('target', pingTarget.trim());
    if (pingCount) params.set('count', String(pingCount));
    if (pingInterval) params.set('interval', String(pingInterval));
    if (pingInterface) params.set('interface', pingInterface.trim());
    const url = `${API_BASE}/api/users/${encodeURIComponent(userId)}/ue/ping/stream?${params.toString()}`;
    try {
      const es = new EventSource(url);
      pingEventSourceRef.current = es;
      es.onmessage = (ev) => {
        if (!ev.data) return;
        try {
          const parsed = JSON.parse(ev.data);
          const line = parsed.line || parsed.msg || ev.data;
          if (line) setPingLines(p=>[...p, line]);
          if (parsed.event === 'done') {
            pingCompletedRef.current = true;
            if (typeof parsed.exit_code === 'number') setPingExitCode(parsed.exit_code);
            setPingLines(p=>[...p, (typeof parsed.exit_code === 'number' && parsed.exit_code === 0) ? '<< ping completed successfully >>' : `<< ping completed (exit ${parsed.exit_code ?? 'unknown'}) >>`]);
            stopPing();
          }
        } catch {
          setPingLines(p=>[...p, ev.data]);
        }
      };
      es.addEventListener('done', (ev:any) => {
        pingCompletedRef.current = true;
        try {
          const data = JSON.parse(ev.data || '{}');
          if (typeof data.exit_code === 'number') setPingExitCode(data.exit_code);
          setPingLines(p=>[...p, (typeof data.exit_code === 'number' && data.exit_code === 0) ? '<< ping completed successfully >>' : `<< ping completed (exit ${data.exit_code ?? 'unknown'}) >>`]);
        } catch {
          setPingLines(p=>[...p, '<< ping completed >>']);
        }
        stopPing();
      });
      es.addEventListener('error', (ev:any) => {
        if (!pingCompletedRef.current) {
          // setPingLines(p=>[...p, '<< ping error >>']);
        }
        stopPing();
      });
    } catch (e:any) {
      setPingLines([`Failed to start ping: ${e?.message || e}`]);
      setIsPinging(false);
    }
  };
  const openPingModal = () => {
    // Attempt to prepopulate target with ext-dn container IP if empty
    if (!pingTarget) {
      // Try several key variants or fuzzy match for ext-dn in nfIps
      const direct = nfIps['EXT-DN'] || nfIps['EXT_DN'] || nfIps['EXTDN'];
      let candidateInfo: any = direct;
      if (!candidateInfo) {
        const found = Object.entries(nfIps||{}).find(([k]) => {
          const lk = k.toLowerCase();
          return lk.includes('ext') && lk.includes('dn');
        });
        if (found) candidateInfo = found[1];
      }
      if (candidateInfo) {
        const ips: string[] = Array.isArray(candidateInfo?.ips) ? candidateInfo.ips.filter(Boolean) : candidateInfo?.ip ? [candidateInfo.ip] : [];
        if (ips.length) setPingTarget(ips[0]);
      }
    }
    setShowPingModal(true);
  };
  const closePingModal = () => { stopPing(); setShowPingModal(false); };
  useEffect(() => () => { stopLogStreaming(); stopPing(); }, []);

  // Status badge component
  const StatusBadge = ({ status }: { status: typeof coreStatus }) => (
    <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${
        status === "running" ? "bg-green-600 text-white" :
        status === "starting" || status === "stopping" ? "bg-yellow-600 text-white" :
        status === "error" ? "bg-red-600 text-white" : "bg-gray-600 text-white"}`}> <span className={`h-2.5 w-2.5 rounded-full ${
          status === "running" ? "bg-green-300 animate-pulse" :
          status === "starting" || status === "stopping" ? "bg-yellow-300 animate-pulse" :
          status === "error" ? "bg-red-300" : "bg-gray-300"}`} /> {status === "running" ? "Running" : status === "starting" ? "Starting..." : status === "stopping" ? "Stopping..." : status === "error" ? "Error" : "Stopped"}</div>
  );

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-6 text-white">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold text-white">OAI 5G Core</h1>
              <p className="text-blue-100 mt-2">RAN Type: <span className="text-xl font-bold">{ranType.toUpperCase()}</span></p>
            </div>
            <div className="flex flex-col items-start md:items-end gap-2">
              <div className="flex items-center gap-2 text-2xl font-bold text-blue-100">
                <span>User ID:</span>
                {userId ? <span className="font-mono bg-white/10 px-2 py-0.5 rounded">{userId}</span> : isUserIdLoading ? (
                  <span className="inline-block h-5 w-5 animate-spin rounded-full border-2 border-white/60 border-t-transparent" aria-label="Loading user id" />
                ) : (
                  <button onClick={() => { void ensureUserId(); }} disabled={isUserIdLoading} className="inline-flex items-center gap-1 text-sm bg-white/10 hover:bg-white/20 text-white rounded px-2 py-1" title="Retry fetching user ID"><span className="text-lg leading-none">↻</span><span>Retry</span></button>
                )}
              </div>
              <button onClick={deleteUser} disabled={!userId || isDeletingUser} className="text-xl font-bold inline-flex items-center px-3 py-1 rounded bg-red-600 text-white hover:bg-red-700 disabled:bg-red-800/50" title={!userId ? "No user to delete" : undefined}>{isDeletingUser ? "Deleting..." : "Delete User"}</button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="space-y-4">
            {/* Core */}
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600">
              <div className="flex items-center justify-between mb-3"><h3 className="text-xl font-semibold text-gray-900 dark:text-white"><TermTooltip term="5G Core">5G Core</TermTooltip></h3><StatusBadge status={coreStatus} /></div>
              <div className="flex gap-2 items-center flex-wrap">
                {coreStatus !== "running" ? (
                  <button onClick={startCore} disabled={isCoreBusy} className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all">Start Core</button>
                ) : (
                  <>
                    <button onClick={stopCore} disabled={isCoreBusy} className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all">Stop Core</button>
                    <button onClick={checkCoreNfHealth} disabled={isCheckingHealth} className="inline-flex items-center rounded-lg bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-800/50 px-3 py-2 text-sm font-semibold text-white transition-all" title="Fetch per-NF health">{isCheckingHealth ? "Checking..." : "Check NF Health"}</button>
                    <select value={nfLogTarget} onChange={(e) => setNfLogTarget(e.target.value)} className="ml-1 rounded bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-sm px-2 py-2 border-2 border-gray-400 dark:border-gray-500" title="Select NF for logs">
                      {nfLogOptions.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
                    </select>
                    <button onClick={() => { setLogStreamNf(nfLogTarget); openLogModal('core'); }} className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition-all" title="View logs">View Logs</button>
                    {coreStatus === "running" && (
                      <span className={`ml-auto text-base font-medium ${allNfHealthy ? "text-green-600" : "text-yellow-600"}`}>{allNfHealthy ? "All NFs healthy" : "NFs health pending/partial"}</span>
                    )}
                  </>
                )}
              </div>
            </div>
            {/* gNodeB */}
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600">
              <div className="flex items-center justify-between mb-3"><h3 className="text-xl font-semibold text-gray-900 dark:text-white">gNodeB</h3><StatusBadge status={gnbStatus} /></div>
              <div className="flex gap-2 items-center">
                {gnbStatus !== "running" ? (
                  <button onClick={startGnb} disabled={isGnbBusy || coreStatus !== "running" || !allNfHealthy} className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all" title={coreStatus !== "running" ? "Start 5G Core first" : !allNfHealthy ? "Ensure all Core NFs are healthy" : undefined}>Start gNodeB</button>
                ) : (
                  <>
                    <button onClick={stopGnb} disabled={isGnbBusy} className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all">Stop gNodeB</button>
                    <button onClick={() => openLogModal('gnb')} className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition-all" title="View logs">View Logs</button>
                  </>
                )}
              </div>
            </div>
            {/* UE */}
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-xl font-semibold text-gray-900 dark:text-white">UE</h3>
                {ueStatus === "running" && (
                  <div className="flex flex-wrap items-center gap-2 mt-1">
                    {(ueTunnelInterface || ueName) && (
                      <span className="inline-flex items-center rounded bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 px-2 py-1 text-base font-mono">Interface: {ueTunnelInterface || ueName}</span>
                    )}
                    {ueTunnelIp && (
                      <span className="inline-flex items-center rounded bg-blue-100 text-blue-800 dark:bg-blue-900/40 dark:text-blue-300 px-2 py-1 text-base font-mono">Tunnel IP: {ueTunnelIp}</span>
                    )}
                    {ueTunnelIps.length > 1 && ueTunnelIps.slice(1).map(ip => (
                      <span key={ip} className="inline-flex items-center rounded bg-blue-50 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400 px-2 py-1 text-base font-mono">{ip}</span>
                    ))}
                  </div>
                )}
                <StatusBadge status={ueStatus} />
              </div>
              <div className="flex flex-col gap-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <ThemedDropdown label="SST" selected={sst} onChange={setSst} options={[{ value: "1", label: "1 — eMBB" }, { value: "2", label: "2 — URLLC" }, { value: "3", label: "3 — mMTC" }]} />
                  <ThemedDropdown label="SD" selected={sd} onChange={setSd} options={[{ value: "16777215", label: "0xFFFFFF" }]} />
                  <ThemedDropdown label="DNN" selected={dnn} onChange={setDnn} options={dnnOptions} />
                </div>
                <div className="flex gap-2 items-center">
                  {ueStatus !== "running" ? (
                    <button onClick={startUe} disabled={isUeBusy || gnbStatus !== "running"} className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 disabled:bg-green-800/50 px-4 py-2 text-sm font-semibold text-white transition-all" title={gnbStatus !== "running" ? "Start gNodeB first" : undefined}>Start UE</button>
                  ) : (
                    <>
                      <button onClick={stopUe} disabled={isUeBusy} className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 disabled:bg-red-800/50 px-4 py-2 text-sm font-semibold text-white transition-all">Stop UE</button>
                      <button onClick={() => openLogModal('ue')} className="inline-flex items-center rounded-lg bg-blue-600 hover:bg-blue-700 px-3 py-2 text-sm font-semibold text-white transition-all" title="View logs">View Logs</button>
                      <button onClick={openPingModal} className="inline-flex items-center rounded-lg bg-indigo-600 hover:bg-indigo-700 px-3 py-2 text-sm font-semibold text-white transition-all" title="Ping from UE">Ping DN</button>
                      {ueImsi && (
                        <span className="ml-auto inline-flex items-center rounded bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300 px-2 py-1 text-base font-mono" title="IMSI">IMSI: {ueImsi}</span>
                      )}
                    </>
                  )}
                </div>
              </div>
            </div>
          </div>
          {/* System Logs */}
          <div className="space-y-4">
            <div className="rounded-lg bg-gray-900 dark:bg-gray-950 p-6 font-mono text-sm text-white min-h-[600px] max-h-[600px] overflow-hidden flex flex-col border-2 border-gray-600 dark:border-gray-500 shadow-lg">
              <div className="mb-3 flex items-center justify-between"><span className="text-lg font-semibold">System Logs</span><button onClick={() => setLogs([])} className="text-sm text-gray-400 hover:text-gray-200">Clear Logs</button></div>
              <div ref={logsRef} className="flex-1 overflow-y-auto space-y-1">
                {logs.length === 0 ? <div className="text-gray-400 italic">No logs yet. Start the core or run actions to see events.</div> : logs.map((log, i) => (
                  <div key={i} className={`${log.includes("successfully") || log.toLowerCase().includes("running") ? "text-green-400" : log.toLowerCase().includes("error") || log.toLowerCase().includes("failed") ? "text-red-400" : log.toLowerCase().includes("warning") || log.includes("Stopping") ? "text-yellow-400" : log.startsWith("[") && log.includes("$") ? "text-blue-400" : "text-gray-300"}`}>{log}</div>
                ))}
              </div>
            </div>
          </div>
          {/* NF Status Grid */}
          {coreStatus === "running" && (
            <div className="lg:col-span-2">
              <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">Network Functions Status</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {expectedNfs.map(nf => {
                  const info = nfHealth[nf.key];
                  const ipInfo = nfIps[nf.key];
                  const running = info?.running === true || String(info?.status || "").toLowerCase() === "running" || ipInfo?.running === true;
                  const healthRaw = info?.health; const healthy = typeof healthRaw === "boolean" ? healthRaw : String(healthRaw || "").toLowerCase() === "healthy";
                  const healthLabel = info ? (healthy ? "Healthy" : healthRaw ? String(healthRaw) : "Unknown") : "Unknown";
                  const ips: string[] = Array.isArray(ipInfo?.ips) ? ipInfo.ips.filter(Boolean) : [];
                  return (
                    <div key={nf.key} className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600">
                      <div className="flex items-start justify-between gap-3">
                        <h4 className="text-xl font-semibold text-gray-900 dark:text-white leading-tight mt-1">{nf.key}</h4>
                        <div className={`inline-flex items-center gap-2 rounded-lg px-3 py-1.5 text-sm font-medium transition-all ${info || ipInfo ? "bg-gray-600 text-white" : "bg-yellow-600 text-white"}`}>
                          <span className={`h-2.5 w-2.5 rounded-full ${running ? "bg-green-300 animate-pulse" : info || ipInfo ? "bg-gray-300" : "bg-yellow-300 animate-pulse"}`} />
                          {ips.length > 0 && (
                            <div className="flex flex-wrap gap-1 justify-start">
                              {ips.map(ip => <span key={ip} className="text-[18px]">{ip}</span>)}
                            </div>
                          )}
                        </div>
                      </div>
                      <p className={`text-base font-medium ${healthy ? "text-green-600" : info ? "text-red-600" : "text-gray-500"}`}>Health: {healthLabel}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
      {showLogModal && (
        <div className="fixed inset-0 z-[999] flex items-start md:items-center justify-center p-4 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md transition-opacity">
          <div className="relative group w-full max-w-10xl">
            {/* Modal content */}
            <div className="relative rounded-2xl bg-white/90 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 flex flex-col max-h-[90vh] overflow-hidden">
              {/* Header / Toolbar */}
              <div className="sticky top-0 z-10 flex items-center gap-4 px-6 py-4 bg-blue-600/90 text-white border-b border-white/10">
                <h2 className="text-lg font-semibold tracking-wide drop-shadow-sm">
                  Live Logs — {logStreamComponent?.toUpperCase()} {logStreamComponent === 'core' && (logStreamNf || nfLogTarget) !== 'ALL' ? `(${logStreamNf})` : ''}
                </h2>
                {logStreamComponent === 'core' && (
                  <select
                    value={logStreamNf}
                    onChange={(e) => { const v = e.target.value; setLogStreamNf(v); if (isStreamingLogs) startLogStreaming('core', v); }}
                    className="ml-2 rounded-md bg-white/20 hover:bg-white/30 focus:bg-white/30 focus:outline-none text-white text-sm px-2 py-1 backdrop-blur border border-white/30"
                    title="Select NF"
                  >
                    {nfLogOptions.map(opt => <option key={opt.value} value={opt.value} className="text-gray-900">{opt.label}</option>)}
                  </select>
                )}
                <div className="ml-auto flex items-center gap-2">
                  <button
                    onClick={() => setAutoScrollStream(a=>!a)}
                    className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-medium transition-colors"
                    title="Toggle auto-scroll"
                  >
                    {autoScrollStream ? 'Auto-Scroll' : 'Manual Scroll'}
                  </button>
                  {isStreamingLogs ? (
                    <button onClick={stopLogStreaming} className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-md bg-red-500/80 hover:bg-red-600 text-white font-semibold shadow-sm transition-colors">Stop</button>
                  ) : (
                    <button onClick={() => logStreamComponent && startLogStreaming(logStreamComponent, logStreamComponent === 'core' ? logStreamNf : 'ALL')} className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-md bg-green-500/80 hover:bg-green-600 text-white font-semibold shadow-sm transition-colors">Start</button>
                  )}
                  <button onClick={() => setLogStreamLines([])} className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-md bg-white/10 hover:bg-white/20 text-white font-medium transition-colors">Clear</button>
                  <button onClick={closeLogModal} className="text-[11px] uppercase tracking-wide px-3 py-1.5 rounded-md bg-white/20 hover:bg-white/30 text-white font-semibold transition-colors">Close</button>
                </div>
              </div>

              {/* Stream body */}
              <div ref={logStreamRef} className="flex-1 overflow-y-auto px-6 py-4 font-mono text-[15px] leading-relaxed bg-gradient-to-b from-transparent via-white/40 dark:via-gray-900/40 to-transparent text-gray-800 dark:text-gray-100 space-y-0.5 scrollbar-thin scrollbar-thumb-indigo-500/40 scrollbar-track-transparent">
                {logStreamLines.length === 0 ? (
                  <div className="italic text-gray-500 dark:text-gray-400 animate-pulse">Waiting for log lines...</div>
                ) : (
                  logStreamLines.map((l,i) => {
                    const lower = l.toLowerCase();
                    const color = lower.includes('error') ? 'text-red-600 dark:text-red-400' : lower.includes('warn') ? 'text-amber-600 dark:text-amber-400' : (lower.includes('started') || lower.includes('running') || lower.includes('listening')) ? 'text-emerald-600 dark:text-emerald-400' : lower.includes('fail') ? 'text-rose-600 dark:text-rose-400' : 'text-gray-800 dark:text-gray-200';
                    const isAsciiTable = (l.includes('|') && /[-]{3,}/.test(l)) || /\bUEs' Information\b|\bgNBs' Information\b/i.test(l);
                    if (isAsciiTable) {
                      return (
                        <pre
                          key={i}
                          className={`relative group pl-3 pr-2 py-1 rounded-md transition-colors overflow-x-auto scrollbar-thin scrollbar-thumb-indigo-500/30 scrollbar-track-transparent ${color} whitespace-pre ${i % 2 === 0 ? 'bg-white/40 dark:bg-white/5' : 'bg-white/20 dark:bg-white/0'} hover:bg-indigo-500/10 dark:hover:bg-indigo-400/10`}
                        >
                          <span className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 opacity-60 group-hover:opacity-100 transition-opacity" />
                          {l}
                        </pre>
                      );
                    }
                    return (
                      <div
                        key={i}
                        className={`relative group pl-3 pr-2 py-1 rounded-md transition-colors break-words ${color} ${i % 2 === 0 ? 'bg-white/40 dark:bg-white/5' : 'bg-white/20 dark:bg-white/0'} hover:bg-indigo-500/10 dark:hover:bg-indigo-400/10`}
                      >
                        <span className="absolute left-0 top-0 h-full w-0.5 rounded-full bg-gradient-to-b from-indigo-500 via-purple-500 to-pink-500 opacity-60 group-hover:opacity-100 transition-opacity" />
                        {l}
                      </div>
                    );
                  })
                )}
              </div>

              {/* Footer status */}
              <div className="flex items-center gap-4 px-6 py-2 border-t border-white/10 text-base uppercase tracking-wide text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-gray-900/60 backdrop-blur">
                <span>{isStreamingLogs ? 'Streaming Active' : 'Stream Paused'}</span>
                <span className="h-1.5 w-1.5 rounded-full animate-pulse bg-gradient-to-r from-blue-500 via-indigo-500 to-fuchsia-500" />
                <span className="ml-auto font-mono text-gray-500 dark:text-gray-500">Lines: {logStreamLines.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      {showPingModal && (
        <div className="fixed inset-0 z-[999] flex items-start md:items-center justify-center p-4 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md transition-opacity">
          <div className="relative group w-full max-w-4xl">
            <div className="relative rounded-2xl bg-white/90 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 flex flex-col max-h-[90vh] overflow-hidden">
              <div className="sticky top-0 z-10 flex flex-wrap items-center gap-3 px-6 py-4 bg-blue-600/90 text-white border-b border-white/10">
                <h2 className="text-xl font-semibold tracking-wide">UE Ping</h2>
                <input
                  type="text"
                  placeholder="Target (e.g. 8.8.8.8 or host)"
                  value={pingTarget}
                  onChange={(e)=>setPingTarget(e.target.value)}
                  className="flex-1 min-w-[160px] rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl placeholder:text-white/60 outline-none"
                />
                <input type="number" min={1} max={100} value={pingCount} onChange={(e)=>setPingCount(Math.min(100, Math.max(1, Number(e.target.value)||5)))} className="w-20 rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl outline-none" title="Count" />
                {/* <input type="number" step="0.1" min={0.1} max={5} value={pingInterval} onChange={(e)=>setPingInterval(Math.min(5, Math.max(0.1, Number(e.target.value)||1)))} className="w-24 rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-sm outline-none" title="Interval (s)" /> */}
                <input type="text" value={pingInterface} onChange={(e)=>setPingInterface(e.target.value)} className="w-28 rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl outline-none" title="Interface" />
                {!isPinging ? (
                  <button onClick={startPing} disabled={!pingTarget} className="rounded bg-green-500/80 hover:bg-green-600 disabled:bg-green-800/50 px-3 py-1 text-xl font-semibold uppercase tracking-wide">Start</button>
                ) : (
                  <button onClick={stopPing} className="rounded bg-red-500/80 hover:bg-red-600 px-3 py-1.5 text-xl font-semibold uppercase tracking-wide">Stop</button>
                )}
                <button onClick={closePingModal} className="ml-auto rounded bg-white/20 hover:bg-white/30 px-3 py-1 text-xl font-semibold uppercase tracking-wide">Close</button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-4 font-mono text-[20px] leading-relaxed bg-gradient-to-b from-transparent via-white/40 dark:via-gray-900/40 to-transparent text-gray-800 dark:text-gray-100 space-y-0.5 scrollbar-thin scrollbar-thumb-indigo-500/40 scrollbar-track-transparent">
                {pingLines.length === 0 ? (
                  <div className="italic text-gray-500 dark:text-gray-400">{isPinging ? 'Starting ping...' : 'Enter a target and start ping.'}</div>
                ) : pingLines.map((l,i)=>(
                  <div key={i} className={`pl-2 pr-2 py-0.5 rounded ${l.toLowerCase().includes('error')?'text-red-600 dark:text-red-400': l.includes('bytes from')?'text-emerald-600 dark:text-emerald-400':'text-gray-700 dark:text-gray-200'} ${i%2===0?'bg-white/40 dark:bg-white/5':'bg-white/20 dark:bg-white/0'}`}>{l}</div>
                ))}
              </div>
              <div className="flex items-center gap-4 px-6 py-2 border-t border-white/10 text-[15px] uppercase tracking-wide text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-gray-900/60 backdrop-blur">
                <span>{isPinging ? 'Ping Running' : 'Idle'}</span>
                {pingExitCode !== null && <span className="font-mono">Exit: {pingExitCode}</span>}
                <span className="ml-auto font-mono text-gray-500 dark:text-gray-500">Lines: {pingLines.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}
      </div>
    </DashboardLayout>
  );
}
