"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2, DownloadIcon, FileSearchIcon, Globe2Icon } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import ThemedDropdown from "@/components/ThemedDropdown";
import { ChevronDown, ChevronUp } from "lucide-react"; // at top


export default function SharedCoreView() {
  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");
  const [pingLog, setPingLog] = useState("");
  const [userId, setUserId] = useState<string | null>(null);


  // Inside the component:
  const [showLog, setShowLog] = useState(true);
  const [showPing, setShowPing] = useState(true);

  const [showDownloadLog, setShowDownloadLog] = useState(true); // or false by default
  const [downloadLog, setDownloadLog] = useState(""); // separate from general log
  
  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");

  const [streamingLogs, setStreamingLogs] = useState(false);

  const logRef = useRef<HTMLDivElement>(null);
  const pingLogRef = useRef<HTMLDivElement>(null);
  const downloadLogRef = useRef<HTMLDivElement>(null); // for download logs
  const eventSourceRef = useRef<EventSource | null>(null);
  const logBufferRef = useRef(""); // 🔧 log buffer

  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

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

  const startUE = async () => {
    setUeStatus("starting");
    setLog(""); 
    setPingLog("");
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
    if (!userId) return;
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
    <>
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
                <p className="text-muted-foreground">Start UE, ping internet, and download files via 5G</p>
              </div>
              <Badge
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
                  { value: "16777215", label: "16777215" },
                  { value: "1", label: "1" },
                  { value: "2", label: "2" },
                ]}
              />
              <ThemedDropdown
                label="DNN"
                selected={dnn}
                onChange={setDnn}
                options={[
                  { value: "oai", label: "oai" },
                  { value: "openairinterface", label: "openairinterface" },
                  { value: "critical", label: "critical" },
                  { value: "iot", label: "iot" },
                ]}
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

              <Button onClick={pingInternet} disabled={!userId}>
                <Globe2Icon className="w-4 h-4 mr-2" />
                Ping Internet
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
                {showLog && (
                  <div
                    ref={logRef}
                    className="p-4 h-64 overflow-auto text-lg whitespace-pre-wrap transition-all duration-300 ease-in-out"
                  >
                    {log}
                  </div>
                )}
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
                    {downloadLog}
                  </div>
                )}
              </div>
            )}
          </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
