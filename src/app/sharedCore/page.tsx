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

  useEffect(() => {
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

  return (
    <DashboardLayout>
      <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm p-6">
        <div className="space-y-6">
        {/* Header */}
        <div className="bg-gradient-to-r from-gray-700 to-gray-800 rounded-lg p-6 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-white">
                Shared: gNB + 5G Core
              </h1>
              <p className="text-blue-100 mt-2">
                Shared testbed with common 5G infrastructure
              </p>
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

        {/* UE Configuration Card */}
        <Card className="bg-gray-50 dark:bg-gray-900 shadow-lg border-2 border-gray-300 dark:border-gray-600">
          <CardContent className="p-6 space-y-6">
            {/* UE Status Information */}
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h4 className="text-xl font-semibold text-gray-900 dark:text-white">UE - User Equipment</h4>
                {supi && (
                  <div className="mt-2">
                    <h4 className="text-xl font-semibold text-green-600 dark:text-green-400">SUPI: {supi}</h4>
                  </div>
                )}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex flex-wrap items-center justify-between gap-6 w-full mt-4">
                  {/* UE IP & Tunnel Info */}
                  <div className="flex flex-col space-y-1">
                    {/* UE IP */}
                    {ueIp && (
                      <div className="text-xl text-gray-600 dark:text-gray-300">
                        UE IP:{" "}
                        <span className="font-mono font-semibold">{ueIp}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col space-y-1">
                    {/* Tunnel Interface */}
                    {tunInterface && (
                      <div className="text-xl text-gray-600 dark:text-gray-300">
                        TUN:{" "}
                        <span className="font-mono font-semibold">{tunInterface}</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* DNN + Slice Selection */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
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

            {/* Button Controls */}
            <div className="flex flex-wrap gap-3">
              <Button 
                onClick={pingInternet} 
                disabled={!userId || pinging}
                className="relative"
              >
                {pinging ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin mr-2" />
                    Pinging...
                  </>
                ) : (
                  <>
                    <Globe2Icon className="w-4 h-4 mr-2" />
                    Ping Internet
                  </>
                )}
              </Button>

              <Button onClick={downloadFile} disabled={!userId}>
                <DownloadIcon className="w-4 h-4 mr-2" />
                Download File via 5G
              </Button>

              <Button onClick={viewPcap} disabled={!userId}>
                <FileSearchIcon className="w-4 h-4 mr-2" />
                View Packet Capture
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* UE Logs Window - Full Width */}
        {log && (
          <div className="flex flex-col">
            <div className="mb-3 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">
                UE Log Output
              </h2>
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

            <div className="flex-1 rounded-lg bg-gray-900 dark:bg-gray-950 p-6 font-mono text-sm text-white min-h-[600px] max-h-[600px] overflow-hidden flex flex-col border-2 border-gray-600 dark:border-gray-500 shadow-lg">
              <LogViewer log={log} showLog={showLog} />
            </div>
          </div>
        )}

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
      </div>
    </DashboardLayout>
  );
}
