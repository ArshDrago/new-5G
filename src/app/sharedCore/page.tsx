"use client";
import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Loader2 } from "lucide-react";

export default function SharedCoreView() {
  const userIdSuffix = "123";
  const imsi = `208950000000${userIdSuffix}`;

  const [ueStatus, setUeStatus] = useState<"idle" | "starting" | "started" | "error">("idle");
  const [log, setLog] = useState("");

  const [dnn, setDnn] = useState("oai");
  const [sst, setSst] = useState("1");
  const [sd, setSd] = useState("001");

  const startUE = async () => {
    setUeStatus("starting");
    setLog("");

    const payload = {
      imsi,
      dnn,
      sst: parseInt(sst),
      sd,
    };

    try {
      const res = await fetch("/api/start-ue", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (data.success) {
        setUeStatus("started");
        setLog(data.message || "UE started successfully.");
      } else {
        setUeStatus("error");
        setLog(data.message || "Failed to start UE.");
      }
    } catch (err) {
      setUeStatus("error");
      setLog("Server error. Check backend.");
    }
  };

  return (
    <div className="p-6">
      <h2 className="text-2xl font-semibold mb-2 text-white">Shared: gNB + 5G Core</h2>
      <p className="mb-4 text-muted-foreground">
        This testbed shares a 5G Core and gNB across all users. You can spawn your own UE below.
      </p>

      <Card className="bg-background border mb-4">
        <CardContent className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="space-y-1">
              <h4 className="text-lg font-medium">Your UE</h4>
              <p className="text-sm text-muted-foreground">IMSI: {imsi}</p>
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
            <div>
              <label className="text-sm font-medium">DNN</label>
              <select
                className="w-full border rounded px-3 py-2 bg-muted"
                value={dnn}
                onChange={(e) => setDnn(e.target.value)}
              >
                <option value="oai">oai</option>
                <option value="internet">internet</option>
                <option value="video">video</option>
                <option value="iot">iot</option>
              </select>
            </div>

            {/* SST Dropdown */}
            <div>
              <label className="text-sm font-medium">SST</label>
              <select
                className="w-full border rounded px-3 py-2 bg-muted"
                value={sst}
                onChange={(e) => setSst(e.target.value)}
              >
                <option value="1">1 – eMBB</option>
                <option value="2">2 – URLLC</option>
                <option value="3">3 – mMTC</option>
              </select>
            </div>

            {/* SD Textbox */}
            <div>
              <label className="text-sm font-medium">SD</label>
              <input
                type="text"
                maxLength={6}
                className="w-full border rounded px-3 py-2 bg-muted"
                value={sd}
                onChange={(e) => setSd(e.target.value)}
              />
            </div>
          </div>


          {/* Start Button */}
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

          {/* Log Box */}
          {log && (
            <div className="mt-4 p-3 rounded-md border text-sm bg-muted text-muted-foreground whitespace-pre-wrap">
              {log}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
