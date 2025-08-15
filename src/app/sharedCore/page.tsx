"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogViewer } from "@/components/LogViewer/LogViewer";
import { Badge } from "@/components/ui/badge";
import { Loader2, DownloadIcon, FileSearchIcon, Globe2Icon } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import ThemedDropdown from "@/components/ThemedDropdown";
import { ChevronDown, ChevronUp } from "lucide-react";
import { useMemo } from "react";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";
import { TermTooltip } from "@/components/ui/TermTooltip";

export default function SharedCoreView() {
  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");
  const [pingLog, setPingLog] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [ueIp, setUeIp] = useState<string | null>(null);
  const [tunInterface, setTunInterface] = useState<string | null>(null);
  const [showLog, setShowLog] = useState(true);
  const [showPing, setShowPing] = useState(true);
  const [showDownloadLog, setShowDownloadLog] = useState(true);
  const [downloadLog, setDownloadLog] = useState("");
  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");
  const [pinging, setPinging] = useState(false);
  const [streamingLogs, setStreamingLogs] = useState(false);

  // Ping modal state
  const [showPingModal, setShowPingModal] = useState(false);
  const [pingTarget, setPingTarget] = useState<string>("8.8.8.8");
  const [pingCount, setPingCount] = useState<number>(5);
  const [pingInterface, setPingInterface] = useState<string>("uesimtun0");
  const [pingLines, setPingLines] = useState<string[]>([]);
  const [isPinging, setIsPinging] = useState(false);
  const [pingExitCode, setPingExitCode] = useState<number | null>(null);
  const pingEventSourceRef = useRef<EventSource | null>(null);

  // Download modal state
  const [showDownloadModal, setShowDownloadModal] = useState(false);
  const [selectedFile, setSelectedFile] = useState<string>("");
  const [downloadLines, setDownloadLines] = useState<string[]>([]);
  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadExitCode, setDownloadExitCode] = useState<number | null>(null);
  const downloadEventSourceRef = useRef<EventSource | null>(null);

  const logRef = useRef<HTMLDivElement>(null);
  const pingLogRef = useRef<HTMLDivElement>(null);
  const downloadLogRef = useRef<HTMLDivElement>(null);
  const eventSourceRef = useRef<EventSource | null>(null);
  const logBufferRef = useRef("");
  const [supi, setSupi] = useState<string | null>(null);

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

  useEffect(() => {
    const validValues = dnnOptions.map((opt) => opt.value);
    if (!validValues.includes(dnn)) {
      setDnn(dnnOptions[0]?.value || "");
    }
  }, [sst]);

  useEffect(() => {
    if (pingLogRef.current) {
      pingLogRef.current.scrollTop = pingLogRef.current.scrollHeight;
    }
  }, [pingLog]);

  useEffect(() => {
    if (showDownloadLog && downloadLogRef.current) {
      downloadLogRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [showDownloadLog, downloadLog]);

  // Terminal output display
  const [isTerminalStreaming, setIsTerminalStreaming] = useState(false);  useEffect(() => {
    if (!streamingLogs || !userId) return;

    eventSourceRef.current = new EventSource(`http://localhost:5000/logs/${userId}`);

    eventSourceRef.current.onmessage = (event) => {
      logBufferRef.current += event.data;
      setLog((prev) => prev + event.data + "\n");
    };

    eventSourceRef.current.onerror = () => {
      console.error("SSE error");
      eventSourceRef.current?.close();
      setStreamingLogs(false);
    }; 

    return () => {
      eventSourceRef.current?.close();
      eventSourceRef.current = null;
    };
  }, [streamingLogs, userId]);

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
    return [];
  }, [sst]);

  const startUE = async () => {
    setUeStatus("starting");
    setLog("");
    setPingLog("");
    setDownloadLog(""); 
    setUserId(null);
    setSupi(null);
    setUeIp(null);
    setTunInterface(null);
    setStreamingLogs(true);

    try {
      const res = await fetch("http://localhost:5000/start_ue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dnn, sst, sd }),
      });
      const data = await res.json();
      console.log("Start UE response:", data);

      if (data.user_id) {
        setUserId(data.user_id);
        setUeStatus("started");

        if (data.supi) {
          setSupi(data.supi);
        }
        
        if (data.tun_interface) {
          setTunInterface(data.tun_interface);
        }

        if (data.ue_ip) {
          setUeIp(data.ue_ip);
        }

      } else {
        setUeStatus("error");
        setLog(data.message || "Failed to start UE.");
      }
    } catch (err) {
      console.error(err);
      setUeStatus("error");
      setLog("Server error. Check backend.");
    }
  };

  const stopUE = async () => {
    if (!userId) return;

    try {
      eventSourceRef.current?.close();
      const res = await fetch(`http://localhost:5000/stop_ue/${userId}`, {
        method: "POST",
      });

      const data = await res.json();

      if (res.ok) {
        setUeStatus("idle");
        setUserId(null);
        setLog((prev) => prev + "🛑 UE stopped successfully.\n");
        setUserId(null);
        setSupi(null);
        setUeIp(null);
        setTunInterface(null);
        setStreamingLogs(false);
      } else {
        throw new Error(data.error || "Failed to stop UE");
      }
    } catch (err) {
      console.error(err);
      setLog((prev) => prev + "❌ Error stopping UE.\n");
    }
  };
  
  const pingInternet = async () => {
    if (!userId || pinging) return;

    setPinging(true);
    try {
      const res = await fetch(`http://localhost:5000/ping/${userId}`);
      const data = await res.json();
      if (data.error) {
        setPingLog((prev) => prev + `Ping error: ${data.error}\n`);
      } else {
        setPingLog((prev) => prev + `${data.ping_result}\n`);
      }
    } catch (err) {
      console.error(err);
      setPingLog((prev) => prev + "Ping failed (network error).\n");
    } finally {
      setPinging(false);
    }
  };

  const downloadFile = async () => {
    if (!userId) return;
    setDownloadLog("");
    setShowLog(false);
    setShowPing(false);
    setDownloadLog((prev) => prev + "▶️ Starting download via UE...\n");

    const evtSource = new EventSource(`http://localhost:5000/download_file/${userId}`);
    evtSource.onmessage = (event) => {
      if (event.data === "__DOWNLOAD_DONE__") {
        evtSource.close();
        return;
      }
      setDownloadLog((prev) => prev + event.data + "\n");
    };
    evtSource.onerror = () => {
      evtSource.close();
      setDownloadLog((prev) => prev + "❌ Download failed or stopped.\n");
    };
  };

  const viewPcap = () => {
    if (!userId) return;
    window.open(`/packetcapture/${userId}`, "_blank");
  };

  // UE Log Output functions - removed as requested

  // Ping modal functions
  const openPingModal = () => {
    setShowPingModal(true);
    setPingLines([]);
    setPingExitCode(null);
  };

  const closePingModal = () => {
    stopPing();
    setShowPingModal(false);
  };

  const startPing = () => {
    if (!pingTarget || isPinging || !userId) return;
    
    setIsPinging(true);
    setPingLines([]);
    setPingExitCode(null);
    
    try {
      const url = `http://localhost:5000/ping_stream/${userId}?target=${encodeURIComponent(pingTarget)}&count=${pingCount}&interface=${encodeURIComponent(pingInterface)}`;
      const es = new EventSource(url);
      pingEventSourceRef.current = es;
      
      es.onmessage = (ev) => {
        if (!ev.data) return;
        try {
          const parsed = JSON.parse(ev.data);
          if (parsed.exit_code !== undefined) {
            setPingExitCode(parsed.exit_code);
            setIsPinging(false);
            es.close();
          } else {
            const line = parsed.msg ?? ev.data;
            setPingLines(p => [...p, line]);
          }
        } catch {
          setPingLines(p => [...p, ev.data]);
        }
      };
      
      es.addEventListener("error", () => {
        setPingLines(p => [...p, "<< ping error >>"]);
        setIsPinging(false);
      });
    } catch (e: any) {
      setPingLines(p => [...p, `Failed to start ping: ${e?.message || e}`]);
      setIsPinging(false);
    }
  };

  const stopPing = () => {
    if (pingEventSourceRef.current) {
      pingEventSourceRef.current.close();
      pingEventSourceRef.current = null;
    }
    setIsPinging(false);
  };

  // Download modal functions
  const openDownloadModal = () => {
    setShowDownloadModal(true);
    setDownloadLines([]);
    setDownloadExitCode(null);
    setSelectedFile("");
  };

  const closeDownloadModal = () => {
    stopDownload();
    setShowDownloadModal(false);
  };

  const downloadFiles = [
    { id: "debian-iso", name: "Debian ISO", size: "3.8GB", url: "https://cdimage.debian.org/debian-cd/current/amd64/iso-dvd/debian-12.2.0-amd64-DVD-1.iso", description: "Latest Debian Linux DVD" },
    { id: "ubuntu-iso", name: "Ubuntu ISO", size: "4.7GB", url: "http://releases.ubuntu.com/22.04/ubuntu-22.04.3-desktop-amd64.iso", description: "Ubuntu 22.04 Desktop" },
    { id: "centos-iso", name: "CentOS ISO", size: "9.6GB", url: "https://mirror.centos.org/centos/7/isos/x86_64/CentOS-7-x86_64-DVD-2009.iso", description: "CentOS 7 DVD ISO" },
    { id: "fedora-iso", name: "Fedora ISO", size: "2.1GB", url: "https://download.fedoraproject.org/pub/fedora/linux/releases/39/Workstation/x86_64/iso/Fedora-Workstation-Live-x86_64-39-1.5.iso", description: "Fedora 39 Workstation" },
    { id: "opensuse-iso", name: "openSUSE ISO", size: "4.3GB", url: "https://download.opensuse.org/distribution/leap/15.5/iso/openSUSE-Leap-15.5-DVD-x86_64-Media.iso", description: "openSUSE Leap 15.5" },
    { id: "kali-iso", name: "Kali Linux ISO", size: "3.5GB", url: "https://cdimage.kali.org/kali-2023.4/kali-linux-2023.4-installer-amd64.iso", description: "Kali Linux 2023.4" }
  ];

  const startDownload = () => {
    if (!selectedFile || isDownloading || !userId) return;
    
    const file = downloadFiles.find(f => f.id === selectedFile);
    if (!file) return;
    
    setIsDownloading(true);
    setDownloadLines([]);
    setDownloadExitCode(null);
    
    try {
      const url = `http://localhost:5000/download_file_stream/${userId}?url=${encodeURIComponent(file.url)}&filename=${encodeURIComponent(file.name)}`;
      const es = new EventSource(url);
      downloadEventSourceRef.current = es;
      
      es.onmessage = (ev) => {
        if (!ev.data) return;
        try {
          const parsed = JSON.parse(ev.data);
          if (parsed.exit_code !== undefined) {
            setDownloadExitCode(parsed.exit_code);
            setIsDownloading(false);
            es.close();
          } else {
            const line = parsed.msg ?? ev.data;
            setDownloadLines(p => [...p, line]);
          }
        } catch {
          setDownloadLines(p => [...p, ev.data]);
        }
      };
      
      es.addEventListener("error", () => {
        setDownloadLines(p => [...p, "<< download error >>"]);
        setIsDownloading(false);
      });
    } catch (e: any) {
      setDownloadLines(p => [...p, `Failed to start download: ${e?.message || e}`]);
      setIsDownloading(false);
    }
  };

  const stopDownload = () => {
    if (downloadEventSourceRef.current) {
      downloadEventSourceRef.current.close();
      downloadEventSourceRef.current = null;
    }
    setIsDownloading(false);
  };

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-blue-600 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Shared: <TermTooltip term="gNB">gNB</TermTooltip> + <TermTooltip term="5G Core">5G Core</TermTooltip>
              </h1>
              <div className="text-blue-100 mt-2">
                Shared testbed with common <TermTooltip term="5G Core">5G infrastructure</TermTooltip>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div
                className={`flex items-center gap-2 rounded-lg px-4 py-2 text-lg font-medium transition-all duration-300 ${
                  ueStatus === "started"
                    ? "bg-green-600 text-white"
                    : ueStatus === "starting"
                      ? "bg-yellow-600 text-white"
                      : ueStatus === "error"
                        ? "bg-red-600 text-white"
                        : "bg-gray-600 text-white"
                }`}
              >
                <div
                  className={`h-3 w-3 rounded-full transition-all duration-300 ${
                    ueStatus === "started"
                      ? "bg-green-300 animate-pulse"
                      : ueStatus === "starting"
                        ? "bg-yellow-300 animate-pulse"
                        : ueStatus === "error"
                          ? "bg-red-300"
                          : "bg-gray-300"
                  }`}
                ></div>
                {ueStatus === "started"
                  ? "Connected"
                  : ueStatus === "starting"
                    ? "Starting..."
                    : ueStatus === "error"
                      ? "Error"
                      : "Not Started"}
              </div>

              {ueStatus === "idle" && (
                <button
                  onClick={startUE}
                  className="inline-flex items-center rounded-lg bg-green-600 hover:bg-green-700 px-6 py-3 text-lg font-semibold text-white transition-all duration-300"
                >
                  <svg
                    className="mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1m-6 4h1m4 0h1"
                    />
                  </svg>
                  Start My UE
                </button>
              )}

              {ueStatus === "started" && (
                <button
                  onClick={stopUE}
                  className="inline-flex items-center rounded-lg bg-red-600 hover:bg-red-700 px-6 py-3 text-lg font-semibold text-white transition-all duration-300"
                >
                  <svg
                    className="mr-2 h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 10h6v4H9z"
                    />
                  </svg>
                  Stop UE
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Two-Pane Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Left Pane - Controls */}
          <div className="space-y-4">
            {/* UE Configuration */}
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600">
              <div className="space-y-4">
                {/* UE Status Information */}
                <div className="flex flex-col gap-3">
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white"><TermTooltip term="UE">UE</TermTooltip> - User Equipment</h3>
                    {supi && (
                      <div className="mt-1">
                        <h4 className="text-lg font-semibold text-green-600 dark:text-green-400"><TermTooltip term="SUPI">SUPI</TermTooltip>: {supi}</h4>
                      </div>
                    )}
                  </div>
                  
                  {/* UE IP & Tunnel Info */}
                  <div className="flex flex-wrap gap-4">
                    {ueIp && (
                      <div className="text-base text-gray-600 dark:text-gray-300">
                        <TermTooltip term="UE">UE</TermTooltip> IP: <span className="font-mono font-semibold">{ueIp}</span>
                      </div>
                    )}
                    {tunInterface && (
                      <div className="text-base text-gray-600 dark:text-gray-300">
                        <TermTooltip term="TUN">TUN</TermTooltip>: <span className="font-mono font-semibold">{tunInterface}</span>
                      </div>
                    )}
                  </div>
                </div>

                {/* DNN + Slice Selection */}
                <div className="space-y-2">
                  <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                    Network Slice Configuration: 
                    <TermTooltip term="SST"> SST</TermTooltip>, 
                    <TermTooltip term="SD"> SD</TermTooltip>, and 
                    <TermTooltip term="DNN"> DNN</TermTooltip> settings
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    <ThemedDropdown
                      label="SST"
                      selected={sst}
                      onChange={setSst}
                      options={[
                        { value: "1", label: "1 — eMBB" },
                        { value: "2", label: "2 — URLLC" },
                        { value: "3", label: "3 — mMTC" },
                      ]}
                    />
                    <ThemedDropdown
                      label="SD"
                      selected={sd}
                      onChange={setSd}
                      options={[
                        { value: "16777215", label: "0xFFFFFF" },
                      ]}
                    />
                    <ThemedDropdown
                      label="DNN"
                      selected={dnn}
                      onChange={setDnn}
                      options={dnnOptions}
                    />
                  </div>
                </div>

                {/* Button Controls */}
                <div className="flex flex-wrap gap-2">
                  <Button 
                    onClick={openPingModal} 
                    disabled={!userId}
                    className="relative text-sm"
                    title="Test network connectivity to external servers"
                  >
                    <Globe2Icon className="w-4 h-4 mr-2" />
                    Ping Internet
                  </Button>

                  <Button 
                    onClick={openDownloadModal} 
                    disabled={!userId} 
                    className="text-sm"
                    title="Download files to test 5G data transfer capabilities"
                  >
                    <DownloadIcon className="w-4 h-4 mr-2" />
                    Download File via 5G
                  </Button>

                  <Button 
                    onClick={viewPcap} 
                    disabled={!userId} 
                    className="text-sm"
                    title="View captured network packets for debugging"
                  >
                    <FileSearchIcon className="w-4 h-4 mr-2" />
                    View Packet Capture
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Right Pane - Terminal */}
          <div className="space-y-4">
            {/* UE Logs Window - Always Visible */}
            <div className="rounded-lg bg-gray-50 dark:bg-gray-900 shadow-lg border-2 border-gray-300 dark:border-gray-600">
              <div className="p-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-semibold text-gray-900 dark:text-white">
                    <TermTooltip term="UE">UE</TermTooltip> Log Output
                  </h3>
                  <div className="flex items-center gap-2">
                    <a
                      href="/ue-log-guide"
                      target="_blank"
                      className="text-sm text-green-600 dark:text-green-400 hover:underline whitespace-nowrap"
                    >
                      What do these logs mean?
                    </a>
                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowLog(!showLog)}
                      className="text-sm"
                    >
                      {showLog ? (
                        <>
                          <ChevronUp className="w-4 h-4 mr-1" />
                          Collapse
                        </>
                      ) : (
                        <>
                          <ChevronDown className="w-4 h-4 mr-1" />
                          Expand
                        </>
                      )}
                    </Button>
                  </div>
                </div>

                <div className="rounded-lg bg-gray-900 dark:bg-gray-950 p-4 font-mono text-sm text-white h-[400px] overflow-hidden flex flex-col border-2 border-gray-600 dark:border-gray-500 shadow-lg">
                  {log && log.length > 0 ? (
                    <LogViewer log={log} showLog={showLog} />
                  ) : (
                    <div className="flex items-center justify-center h-full text-gray-500 dark:text-gray-400 italic">
                      No logs available. Start UE to see output.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Content Grid - Ping and Download */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

          {/* Ping Results Window */}
          {pingLog && (
            <div className="flex flex-col">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Ping Results
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowPing(!showPing)}
                  className="text-sm"
                >
                  {showPing ? (
                    <>
                      <ChevronUp className="w-4 h-4 mr-1" />
                      Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-1" />
                      Expand
                    </>
                  )}
                </Button>
              </div>

              <div className="flex-1 rounded-lg bg-gray-900 dark:bg-gray-950 p-6 font-mono text-sm text-white min-h-[400px] max-h-[400px] overflow-hidden flex flex-col border-2 border-gray-600 dark:border-gray-500 shadow-lg">
                {showPing && (
                  <div
                    ref={pingLogRef}
                    className="flex-1 overflow-y-auto text-gray-200 dark:text-gray-100"
                  >
                    {pingLog}
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Download File Log Window */}
          {downloadLog && (
            <div className="flex flex-col">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Download File Logs
                </h2>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowDownloadLog(!showDownloadLog)}
                  className="text-sm"
                >
                  {showDownloadLog ? (
                    <>
                      <ChevronUp className="w-4 h-4 mr-1" />
                      Collapse
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4 mr-1" />
                      Expand
                    </>
                  )}
                </Button>
              </div>

              <div className="flex-1 rounded-lg bg-gray-900 dark:bg-gray-950 p-6 font-mono text-sm text-white min-h-[400px] max-h-[400px] overflow-hidden flex flex-col border-2 border-gray-600 dark:border-gray-500 shadow-lg">
                {showDownloadLog && (
                  <div
                    ref={downloadLogRef}
                    className="flex-1 overflow-y-auto"
                  >
                    <LogViewer log={downloadLog} showLog={showDownloadLog} />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Network Functions Status - Only show when UE is connected */}
        {ueStatus === "started" && (
          <div>
            <h3 className="mb-4 text-lg font-semibold text-gray-900 dark:text-white">
              Network Functions Status
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                {
                  name: "Shared gNB",
                  status: "active",
                  description: "Radio Access Network",
                },
                {
                  name: "5G Core",
                  status: "active", 
                  description: "Core Network Functions",
                },
                {
                  name: "AMF",
                  status: "active",
                  description: "Access and Mobility Management",
                },
                {
                  name: "SMF",
                  status: "active",
                  description: "Session Management",
                },
                {
                  name: "UPF",
                  status: "active",
                  description: "User Plane Function",
                },
                {
                  name: "AUSF",
                  status: "active",
                  description: "Authentication Server",
                },
                {
                  name: "UDM",
                  status: "active",
                  description: "Unified Data Management",
                },
                {
                  name: "PCF",
                  status: "active",
                  description: "Policy Control",
                },
              ].map((nf) => (
                <div
                  key={nf.name}
                  className="rounded-lg bg-gray-50 dark:bg-gray-900 p-4 shadow-lg border-2 border-gray-300 dark:border-gray-600"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {nf.name}
                    </h4>
                    <div className="h-2 w-2 rounded-full bg-green-500"></div>
                  </div>
                  <p className="text-xs text-gray-600 dark:text-gray-400">
                    {nf.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Ping Internet Modal */}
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
                  onChange={(e) => setPingTarget(e.target.value)}
                  className="flex-1 min-w-[160px] rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl placeholder:text-white/60 outline-none"
                />
                <input type="number" min={1} max={100} value={pingCount} onChange={(e) => setPingCount(Math.min(100, Math.max(1, Number(e.target.value) || 5)))} className="w-20 rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl outline-none" title="Count" />
                <input type="text" value={pingInterface} onChange={(e) => setPingInterface(e.target.value)} className="w-28 rounded bg-white/20 focus:bg-white/30 px-2 py-1 text-xl outline-none" title="Interface" />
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
                ) : pingLines.map((l, i) => (
                  <div key={i} className={`pl-2 pr-2 py-0.5 rounded ${l.toLowerCase().includes('error') ? 'text-red-600 dark:text-red-400' : l.includes('bytes from') ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200'} ${i % 2 === 0 ? 'bg-white/40 dark:bg-white/5' : 'bg-white/20 dark:bg-white/0'}`}>{l}</div>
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

      {/* Download Modal */}
      {showDownloadModal && (
        <div className="fixed inset-0 z-[999] flex items-start md:items-center justify-center p-4 bg-gradient-to-br from-slate-900/90 via-slate-800/90 to-slate-900/90 backdrop-blur-md transition-opacity">
          <div className="relative group w-full max-w-4xl">
            <div className="relative rounded-2xl bg-white/90 dark:bg-gray-900/85 backdrop-blur-xl shadow-2xl ring-1 ring-black/5 dark:ring-white/10 flex flex-col max-h-[90vh] overflow-hidden">
              <div className="sticky top-0 z-10 px-6 py-4 bg-purple-600/90 text-white border-b border-white/10">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold tracking-wide">Download File via 5G</h2>
                  <div className="flex items-center gap-2">
                    {!isDownloading ? (
                      <button onClick={startDownload} disabled={!selectedFile} className="rounded bg-green-500/80 hover:bg-green-600 disabled:bg-green-800/50 px-3 py-1 text-xl font-semibold uppercase tracking-wide">Start</button>
                    ) : (
                      <button onClick={stopDownload} className="rounded bg-red-500/80 hover:bg-red-600 px-3 py-1.5 text-xl font-semibold uppercase tracking-wide">Stop</button>
                    )}
                    <button onClick={closeDownloadModal} className="rounded bg-white/20 hover:bg-white/30 px-3 py-1 text-xl font-semibold uppercase tracking-wide">Close</button>
                  </div>
                </div>
                
                {/* File Selection Buttons */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {downloadFiles.map(file => (
                    <button
                      key={file.id}
                      onClick={() => setSelectedFile(file.id)}
                      className={`p-4 rounded-lg border-2 transition-all text-left ${
                        selectedFile === file.id
                          ? 'border-white bg-white/20 text-white'
                          : 'border-white/30 bg-white/10 text-white/80 hover:bg-white/15 hover:border-white/50'
                      }`}
                    >
                      <div className="font-semibold text-sm mb-1">{file.name}</div>
                      <div className="text-xs text-white/70">{file.size}</div>
                    </button>
                  ))}
                </div>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-4 font-mono text-[20px] leading-relaxed bg-gradient-to-b from-transparent via-white/40 dark:via-gray-900/40 to-transparent text-gray-800 dark:text-gray-100 space-y-0.5 scrollbar-thin scrollbar-thumb-indigo-500/40 scrollbar-track-transparent">
                {downloadLines.length === 0 ? (
                  <div className="italic text-gray-500 dark:text-gray-400">{isDownloading ? 'Starting download...' : 'Select a file and start download.'}</div>
                ) : downloadLines.map((l, i) => (
                  <div key={i} className={`pl-2 pr-2 py-0.5 rounded ${l.toLowerCase().includes('error') ? 'text-red-600 dark:text-red-400' : l.includes('Downloaded') || l.includes('100%') ? 'text-emerald-600 dark:text-emerald-400' : 'text-gray-700 dark:text-gray-200'} ${i % 2 === 0 ? 'bg-white/40 dark:bg-white/5' : 'bg-white/20 dark:bg-white/0'}`}>{l}</div>
                ))}
              </div>
              <div className="flex items-center gap-4 px-6 py-2 border-t border-white/10 text-[15px] uppercase tracking-wide text-gray-600 dark:text-gray-400 bg-white/50 dark:bg-gray-900/60 backdrop-blur">
                <span>{isDownloading ? 'Download Running' : 'Idle'}</span>
                {downloadExitCode !== null && <span className="font-mono">Exit: {downloadExitCode}</span>}
                <span className="ml-auto font-mono text-gray-500 dark:text-gray-500">Lines: {downloadLines.length}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      </div>
    </DashboardLayout>
  );
}
