"use client";

import { useEffect, useRef, useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";
import Breadcrumb from "@/components/Breadcrumbs/Breadcrumb";
import { io, Socket } from "socket.io-client";
import ThemedDropdown from "@/components/ThemedDropdown";

let socket: Socket;

export default function SharedCoreView() {
  // const userIdSuffix = "001";
  // const imsi = `001010000000${userIdSuffix}`;

  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");
  const [pingLog, setPingLog] = useState("");
  const [userId, setUserId] = useState<string | null>(null);

  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("16777215");

  const logRef = useRef<HTMLDivElement>(null);
  const pingLogRef = useRef<HTMLDivElement>(null);

  // Auto-scroll logs
  useEffect(() => {
    if (logRef.current) {
      logRef.current.scrollTop = logRef.current.scrollHeight;
    }
  }, [log]);

  useEffect(() => {
    console.log("UE State:", { ueStatus, log, userId, dnn, sst, sd });
  }, [ueStatus, log, userId, dnn, sst, sd]);

  const startUE = async () => {
    setUeStatus("starting");
    setLog("");

    try {
      const res = await fetch("/start_ue", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
            dnn,
            sst,
            sd
        })
      });

      const data = await res.json();

      if (data.user_id) {
        setUserId(data.user_id);
        setUeStatus("started");

        // Connect WebSocket
        socket = io("http://localhost:5000");
        socket.emit("join", { user_id: data.user_id });

        socket.on("log", (msg: { user_id: string; data: string }) => {
          if (msg.user_id === data.user_id) {
            setLog((prev) => prev + msg.data + "\n");
          }
        });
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
      setPingLog((prev) => prev + `${data.ping_result}\n`);
    } catch {
      setPingLog((prev) => prev + "Ping failed.\n");
    }
  };

  return (
    <>
    <Breadcrumb pageName="Shared: gNB + 5G Core"></Breadcrumb>
    
    
    <div className="p-6">
      {/* <h2 className="text-2xl font-semibold mb-2">Shared: gNB + 5G Core</h2> */}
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
            <div>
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

          <div className="flex gap-3">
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
          </div>
          
          {/* Log Box */}
          <div className="flex space-x-4 mt-4">
            {log && (
              <div
                ref={logRef}
                className="w-1/2 p-3 h-64 overflow-auto rounded-md border text-sm bg-muted text-muted-foreground whitespace-pre-wrap"
              >
                {log}
              </div>
            )}

            {pingLog && (
              <div
                ref={pingLogRef}
                className="w-1/2 p-3 h-64 overflow-auto rounded-md border text-xl bg-muted text-muted-foreground whitespace-pre-wrap"
              >
                {pingLog}
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
    </>
  );
}
