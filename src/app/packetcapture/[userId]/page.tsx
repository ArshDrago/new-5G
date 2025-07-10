"use client";
import { useEffect, useState, useRef } from "react";

export default function PacketCapture({ userId }: { userId: string }) {
  const [packets, setPackets] = useState<any[]>([]);
  const [pinging, setPinging] = useState(false);
  const [error, setError] = useState("");
  const evtSourceRef = useRef<EventSource | null>(null);

  const handlePingClick = () => {
    setPinging(true);
    setError("");
    setPackets([]);

    if (evtSourceRef.current) {
      evtSourceRef.current.close();
    }

    const evtSource = new EventSource(`/live_gtpu_capture/${userId}`);
    evtSourceRef.current = evtSource;

    evtSource.onmessage = (e) => {
      try {
        const pkt = JSON.parse(e.data);
        if (Array.isArray(pkt)) {
          setPackets((prev) => [...prev, ...pkt]);
        }
      } catch {
        // Ignore parse errors on partial data chunks
      }
    };

    evtSource.onerror = () => {
      setPinging(false);
      setError("Live capture ended or error occurred.");
      evtSource.close();
    };
  };

  // Clean up EventSource on unmount
  useEffect(() => {
    return () => {
      if (evtSourceRef.current) evtSourceRef.current.close();
    };
  }, []);

  return (
    <div className="max-w-6xl mx-auto p-4">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-semibold">Live UPF GTP-U Packet Capture</h2>
        <button
          onClick={handlePingClick}
          disabled={pinging}
          className={`px-5 py-2 rounded-md text-white font-semibold transition-colors
            ${pinging ? "bg-gray-400 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-700"}`}
          aria-label="Ping UE and start packet capture"
        >
          {pinging ? "Pinging & Capturing..." : "Ping UE & Start Capture"}
        </button>
      </div>

      {error && (
        <p
          className="mb-4 text-red-700 font-semibold border border-red-300 rounded p-3 bg-red-50"
          role="alert"
        >
          {error}
        </p>
      )}

      {pinging && packets.length === 0 && (
        <p className="mb-4 text-gray-600 italic">Capturing packets... please wait.</p>
      )}

      {!pinging && packets.length === 0 && !error && (
        <p className="text-gray-500 text-lg">No packets captured yet. Click the button above to start.</p>
      )}

      {packets.length > 0 && (
        <div className="overflow-auto border rounded shadow max-h-[480px]">
          <table className="min-w-full text-sm divide-y divide-gray-200 table-fixed">
            <thead className="bg-gray-50 sticky top-0 z-10">
              <tr>
                {["Time", "Source", "Destination", "Protocol", "Length", "Info"].map((col) => (
                  <th
                    key={col}
                    className="px-4 py-2 text-left text-xs font-semibold text-gray-700 uppercase tracking-wide select-none"
                  >
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {packets.map((pkt: any, i: number) => {
                const frame = pkt._source?.layers || {};
                return (
                  <tr
                    key={i}
                    className="hover:bg-blue-50 cursor-default select-text transition-colors"
                  >
                    <td className="px-4 py-2">{frame?.frame?.["frame.time"] || "-"}</td>
                    <td className="px-4 py-2">{frame?.ip?.["ip.src"] || "-"}</td>
                    <td className="px-4 py-2">{frame?.ip?.["ip.dst"] || "-"}</td>
                    <td className="px-4 py-2">
                      {frame?.frame?.["frame.protocols"]?.split(":").pop() || "-"}
                    </td>
                    <td className="px-4 py-2">{frame?.frame?.["frame.len"] || "-"}</td>
                    <td className="px-4 py-2">
                      {/* Show TCP flags or fallback */}
                      {frame?.tcp?.["tcp.flags_tree"]?.["tcp.flags.str"] ||
                        frame?.gtp?.["gtp.message.type"] || // GTP message type if present
                        "-"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
