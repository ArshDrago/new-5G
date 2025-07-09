"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import ThemedDropdown from "@/components/ThemedDropdown";

export default function SharedCoreView() {
  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");
  const [pingLog, setPingLog] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");

  const [streamingLogs, setStreamingLogs] = useState(false);

  const logRef = useRef<HTMLDivElement>(null);
  const pingLogRef = useRef<HTMLDivElement>(null);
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
    if (!streamingLogs || !userId) return;

    eventSourceRef.current = new EventSource(`http://localhost:5000/logs/${userId}`);

    eventSourceRef.current.onmessage = (event) => {
      logBufferRef.current += event.data;

      if (event.data.includes("\n")) {
        const lines = logBufferRef.current.split("\n");
        logBufferRef.current = lines.pop() ?? ""; // Save incomplete line
        setLog((prev) => prev + lines.join("\n") + "\n");
      }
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
    setStreamingLogs(false);

    try {
      const res = await fetch("/start_ue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dnn, sst, sd }),
      });

      const data = await res.json();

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

  const toggleLogStreaming = () => {
    if (!userId) return;
    if (streamingLogs) {
      eventSourceRef.current?.close();
      eventSourceRef.current = null;
      setStreamingLogs(false);
    } else {
      setLog(""); // Reset log on new stream
      logBufferRef.current = ""; // 🔧 clear log buffer
      setStreamingLogs(true);
    }
  };

  return (
    <>
      <Breadcrumb pageName="Shared: gNB + 5G Core" />

      <div className="p-6">
        <p className="mb-4 text-xl text-muted-foreground">
          This testbed shares a 5G Core and gNB across all users. You can spawn your own UE below.
        </p>

        <Card className="bg-background border mb-4">
          <CardContent className="p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="space-y-1">
                <h4 className="text-xl font-medium">UE - User Equipment</h4>
                <p className="text-lg text-muted-foreground">Start UE to obtain IMSI</p>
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
            <div className="grid gap-3 md:grid-cols-3 mb-4">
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
            </div>

            <div className="flex gap-3 mb-4">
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

              <Button onClick={pingInternet} disabled={!userId}>
                Ping Internet
              </Button>

              <Button onClick={toggleLogStreaming} disabled={!userId || ueStatus !== "started"}>
                {streamingLogs ? "Stop Logs" : "Show Logs"}
              </Button>
            </div>

            {/* Logs */}
            <div className="flex space-x-4 mt-4">
              <div
                ref={logRef}
                className="w-1/2 p-3 h-64 overflow-auto rounded-md border text-sm bg-muted text-muted-foreground whitespace-pre-wrap"
              >
                {log || "Logs will appear here..."}
              </div>

              <div
                ref={pingLogRef}
                className="w-1/2 p-3 h-64 overflow-auto rounded-md border text-sm bg-muted text-muted-foreground whitespace-pre-wrap"
              >
                {pingLog || "Ping results will appear here..."}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
