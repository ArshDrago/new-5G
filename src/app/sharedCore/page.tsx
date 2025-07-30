"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LogViewer } from "@/components/LogViewer/LogViewer";
import { Badge } from "@/components/ui/badge";
import { Loader2, DownloadIcon, FileSearchIcon, Globe2Icon } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import ThemedDropdown from "@/components/ThemedDropdown";
import { ChevronDown, ChevronUp } from "lucide-react"; // at top
import { useMemo } from "react";
import { DashboardLayout } from "@/components/Layouts/DashboardLayout";

export default function SharedCoreView() {
  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");
  const [pingLog, setPingLog] = useState("");
  const [userId, setUserId] = useState<string | null>(null);
  const [ueIp, setUeIp] = useState<string | null>(null);
  const [tunInterface, setTunInterface] = useState<string | null>(null);

  // Inside the component:
  const [showLog, setShowLog] = useState(true);
  const [showPing, setShowPing] = useState(true);

  const [showDownloadLog, setShowDownloadLog] = useState(true); // or false by default
  const [downloadLog, setDownloadLog] = useState(""); // separate from general log
  
  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");
  const [pinging, setPinging] = useState(false);

  const [streamingLogs, setStreamingLogs] = useState(false);

  const logRef = useRef<HTMLDivElement>(null);
  const pingLogRef = useRef<HTMLDivElement>(null);
  const downloadLogRef = useRef<HTMLDivElement>(null); // for download logs
  const eventSourceRef = useRef<EventSource | null>(null);
  const logBufferRef = useRef(""); // 🔧 log buffer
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
      const res = await fetch("/start_ue", {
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


        // ⏳ Wait for 5 seconds before fetching UE info
        // setTimeout(async () => {
        //   const infoRes = await fetch(`http://localhost:5000/ue_info/${data.user_id}`);
        //   const infoData = await infoRes.json();

        //   if (infoRes.ok) {
        //     setUeIp(infoData.ue_ip);
        //     setTunInterface(infoData.tun_interface);
        //   } else {
        //     console.error("Failed to fetch UE info:", infoData.error);
        //     setLog((prev) => prev + "[INFO] UE details not available yet.\n");
        //   }
        // }, 5000); // 👈 5-second delay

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
    if (!userId || pinging) return; // Prevent multiple clicks

    setPinging(true); // Start spinner
    try {
      const res = await fetch(`http://127.0.0.1:5000/ping/${userId}`);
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
      setPinging(false); // Stop spinner
    }
  };

  const downloadFile = async () => {
    if (!userId) return;
    setDownloadLog(""); // Clear previous logs
    setShowLog(false); // Hide general log box
    setShowPing(false); // Hide ping log box
    setDownloadLog((prev) => prev + "▶️ Starting download via UE...\n");

    const evtSource = new EventSource(`/download_file/${userId}`);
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
      <Breadcrumb pageName="Shared: gNB + 5G Core" />

      <div className="p-6 space-y-6">
        <p className="text-xl text-muted-foreground">
          This testbed shares a 5G Core and gNB across all users. You can spawn your own UE below.
        </p>

        <Card className="bg-background border shadow-sm rounded-2xl">
          <CardContent className="p-6 space-y-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
              <div>
                <h4 className="text-xl font-semibold">UE - User Equipment</h4>
                {supi && (
                  <div className="mt-2">
                    {/* <Badge variant="secondary" className="text-lg rounded-xl px-4 py-2"> */}
                      <h4 className="text-xl font-semibold text-green">SUPI: {supi}</h4>
                    {/* </Badge> */}
                  </div>
                )}
              </div>
              <div className="flex flex-col items-start">
                <div className="flex flex-wrap items-center justify-between gap-6 w-full mt-4">
                  {/* UE IP & Tunnel Info */}
                  <div className="flex flex-col space-y-1">
                    {/* UE IP */}
                    {ueIp && (
                      <div className="text-xl text-muted-foreground">
                        UE IP:{" "}
                        <span className="font-mono font-semibold">{ueIp}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col space-y-1">
                    {/* Tunnel Interface */}
                    {tunInterface && (
                      <div className="text-xl text-muted-foreground">
                        TUN:{" "}
                        <span className="font-mono font-semibold">{tunInterface}</span>
                      </div>
                    )}
                  </div>

                  {/* Status Badge */}
                  <Badge
                    className="text-lg rounded-xl px-4 py-2 min-w-[120px] text-center"
                    variant={
                      ueStatus === "started"
                        ? "success"
                        : ueStatus === "starting"
                        ? "secondary"
                        : ueStatus === "error"
                        ? "destructive"
                        : "outline"
                    }
                  >
                    {ueStatus === "started" && "Connected"}
                    {ueStatus === "starting" && "Starting..."}
                    {ueStatus === "error" && "Error"}
                    {ueStatus === "idle" && "Not Started"}
                  </Badge>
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
                  // { value: "1", label: "0x000001" },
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
              {ueStatus === "started" ? (
                <Button
                  variant="destructive"
                  onClick={stopUE}
                  disabled={!userId}
                >
                  <Loader2 className="w-4 h-4 mr-2" />
                  Stop UE
                </Button>
              ) : (
                <Button onClick={startUE} disabled={ueStatus === "starting"}>
                  {ueStatus === "starting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin mr-2" />
                      Starting UE...
                    </>
                  ) : (
                    "Start My UE"
                  )}
                </Button>
              )}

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

          <div className="flex flex-col gap-4">
            {log && (
              <div className="w-full border rounded-lg bg-muted text-muted-foreground">
                <div className="flex items-center justify-between p-2 border-b">
                  <h4 className="text-base font-semibold">UE Log Output</h4>

                  <div className="flex items-center gap-2">
                    <a
                      href="/ue-log-guide"
                      target="_blank"
                      className="text-base text-green-600 hover:underline whitespace-nowrap"
                    >
                      What do these logs mean?
                    </a>

                    <Button
                      variant="ghost"
                      size="sm"
                      onClick={() => setShowLog(!showLog)}
                      className="text-base"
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
                <LogViewer log={log} showLog={showLog} />
              </div>
            )}
            {pingLog && (
              <div className="w-full border rounded-lg bg-muted text-muted-foreground">
                <div className="flex items-center justify-between p-2 border-b">
                  <h4 className="text-base font-semibold">Ping Results</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowPing(!showPing)}
                    className="text-base"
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
                {showPing && (
                  <div
                    ref={pingLogRef}
                    className="p-4 h-64 overflow-auto text-lg whitespace-pre-wrap transition-all duration-300 ease-in-out"
                  >
                    {pingLog}
                  </div>
                )}
                
              </div>
            )}
            {/* ===== DOWNLOAD FILE LOG BOX ===== */}
            {downloadLog && (
              <div className="w-full border rounded-lg bg-muted text-muted-foreground">
                <div className="flex items-center justify-between p-2 border-b">
                  <h4 className="text-base font-semibold">Download File Logs</h4>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowDownloadLog(!showDownloadLog)}
                    className="text-base"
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
                {showDownloadLog && (
                  <div
                    ref={downloadLogRef} // or create a new ref if needed
                    className="p-4 h-64 overflow-auto text-lg whitespace-pre-wrap"
                  >
                    <LogViewer log={downloadLog} showLog={showDownloadLog} />
                  </div>
                )}
              </div>
            )}
          </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
