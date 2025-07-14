// "use client";

// import { useState, useEffect, useRef } from "react";
// import { useSearchParams } from "next/navigation";

// export default function CoreManagementPage() {
//   const searchParams = useSearchParams();
//   const ranType = searchParams.get("ran") || "rfsim";

//   const [coreStatus, setCoreStatus] = useState<
//     "stopped" | "starting" | "running" | "stopping"
//   >("stopped");
//   const [logs, setLogs] = useState<string[]>([]);
//   const [command, setCommand] = useState("");
//   const [commandHistory, setCommandHistory] = useState<string[]>([]);
//   const [historyIndex, setHistoryIndex] = useState(-1);

//   const logsRef = useRef<HTMLDivElement>(null);
//   const commandInputRef = useRef<HTMLInputElement>(null);

//   const addLog = (message: string) => {
//     const timestamp = new Date().toLocaleTimeString();
//     const logEntry = `[${timestamp}] ${message}`;
//     setLogs((prev) => [...prev, logEntry]);
//   };

//   const scrollToBottom = () => {
//     if (logsRef.current) {
//       logsRef.current.scrollTop = logsRef.current.scrollHeight;
//     }
//   };

//   useEffect(() => {
//     scrollToBottom();
//   }, [logs]);

//   const startCore = () => {
//     setCoreStatus("starting");
//     addLog(`Starting 5G Core with ${ranType.toUpperCase()}...`);
//     addLog(`Initializing network functions...`);
//     addLog(`AMF (Access and Mobility Management Function) starting...`);
//     addLog(`SMF (Session Management Function) starting...`);
//     addLog(`UPF (User Plane Function) starting...`);

//     // Simulate startup process
//     setTimeout(() => {
//       addLog(`AUSF (Authentication Server Function) started successfully`);
//       addLog(`UDM (Unified Data Management) started successfully`);
//       addLog(`PCF (Policy Control Function) started successfully`);
//       addLog(`NRF (Network Repository Function) started successfully`);
//       addLog(`${ranType.toUpperCase()} simulation initialized`);
//       addLog(`5G Core network is now running`);
//       setCoreStatus("running");
//     }, 3000);
//   };

//   const stopCore = () => {
//     setCoreStatus("stopping");
//     addLog(`Stopping 5G Core...`);
//     addLog(`Shutting down network functions...`);

//     setTimeout(() => {
//       addLog(`5G Core stopped successfully`);
//       setCoreStatus("stopped");
//     }, 2000);
//   };

//   const executeCommand = () => {
//     if (!command.trim()) return;

//     const cmd = command.trim();
//     addLog(`$ ${cmd}`);
//     setCommandHistory((prev) => [...prev, cmd]);
//     setHistoryIndex(-1);

//     // Simulate command responses
//     setTimeout(() => {
//       switch (cmd.toLowerCase()) {
//         case "status":
//           addLog(`Core Status: ${coreStatus}`);
//           addLog(`RAN Type: ${ranType.toUpperCase()}`);
//           break;
//         case "help":
//           addLog(`Available commands:`);
//           addLog(`  status - Show current status`);
//           addLog(`  logs - Show recent logs`);
//           addLog(`  clear - Clear log window`);
//           addLog(`  restart - Restart the core`);
//           break;
//         case "clear":
//           setLogs([]);
//           break;
//         case "logs":
//           addLog(`Showing recent system logs...`);
//           addLog(`UPF throughput: 1.2 Gbps`);
//           addLog(`Active UE sessions: 0`);
//           addLog(`Memory usage: 45%`);
//           break;
//         case "restart":
//           if (coreStatus === "running") {
//             stopCore();
//             setTimeout(() => startCore(), 2500);
//           } else {
//             addLog(`Core is not running`);
//           }
//           break;
//         default:
//           addLog(`Command not found: ${cmd}`);
//           addLog(`Type &apos;help&apos; for available commands`);
//       }
//     }, 500);

//     setCommand("");
//   };

//   const handleKeyDown = (e: React.KeyboardEvent) => {
//     if (e.key === "Enter") {
//       executeCommand();
//     } else if (e.key === "ArrowUp") {
//       e.preventDefault();
//       if (commandHistory.length > 0) {
//         const newIndex = historyIndex + 1;
//         if (newIndex < commandHistory.length) {
//           setHistoryIndex(newIndex);
//           setCommand(commandHistory[commandHistory.length - 1 - newIndex]);
//         }
//       }
//     } else if (e.key === "ArrowDown") {
//       e.preventDefault();
//       if (historyIndex > 0) {
//         const newIndex = historyIndex - 1;
//         setHistoryIndex(newIndex);
//         setCommand(commandHistory[commandHistory.length - 1 - newIndex]);
//       } else if (historyIndex === 0) {
//         setHistoryIndex(-1);
//         setCommand("");
//       }
//     }
//   };

//   return (
//     <div className="min-h-screen bg-gray-1 dark:bg-[#020d1a] p-6">
//       <div className="mx-auto max-w-7xl">
//         {/* Header */}
//         <div className="mb-6 flex items-center justify-between">
//           <div>
//             <h1 className="text-heading-3 font-bold text-dark dark:text-white">
//               5G Core Management
//             </h1>
//             <p className="text-dark-5 dark:text-dark-6">
//               RAN Type:{" "}
//               <span className="font-semibold text-primary">
//                 {ranType.toUpperCase()}
//               </span>
//             </p>
//           </div>

//           <div className="flex items-center gap-4">
//             <div
//               className={`flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium ${
//                 coreStatus === "running"
//                   ? "bg-green-light-7 text-green-DEFAULT"
//                   : coreStatus === "starting" || coreStatus === "stopping"
//                     ? "bg-yellow-light-4 text-yellow-dark-2"
//                     : "bg-gray-2 text-dark-5"
//               }`}
//             >
//               <div
//                 className={`h-2 w-2 rounded-full ${
//                   coreStatus === "running"
//                     ? "bg-green-DEFAULT animate-pulse"
//                     : coreStatus === "starting" || coreStatus === "stopping"
//                       ? "bg-yellow-dark-2 animate-pulse"
//                       : "bg-dark-5"
//                 }`}
//               ></div>
//               {coreStatus === "running"
//                 ? "Running"
//                 : coreStatus === "starting"
//                   ? "Starting..."
//                   : coreStatus === "stopping"
//                     ? "Stopping..."
//                     : "Stopped"}
//             </div>

//             {coreStatus === "stopped" && (
//               <button
//                 onClick={startCore}
//                 className="inline-flex items-center rounded-lg bg-primary px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-primary/90 hover:shadow-xl"
//               >
//                 <svg
//                   className="mr-2 h-4 w-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M14.828 14.828a4 4 0 01-5.656 0M9 10h1m4 0h1m-6 4h1m4 0h1"
//                   />
//                 </svg>
//                 Start Core
//               </button>
//             )}

//             {coreStatus === "running" && (
//               <button
//                 onClick={stopCore}
//                 className="inline-flex items-center rounded-lg bg-red px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all duration-200 hover:bg-red-dark hover:shadow-xl"
//               >
//                 <svg
//                   className="mr-2 h-4 w-4"
//                   fill="none"
//                   stroke="currentColor"
//                   viewBox="0 0 24 24"
//                 >
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
//                   />
//                   <path
//                     strokeLinecap="round"
//                     strokeLinejoin="round"
//                     strokeWidth={2}
//                     d="M9 10h6v4H9z"
//                   />
//                 </svg>
//                 Stop Core
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Main Content Grid */}
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//           {/* Logs Window */}
//           <div className="flex flex-col">
//             <div className="mb-3 flex items-center justify-between">
//               <h2 className="text-lg font-semibold text-dark dark:text-white">
//                 System Logs
//               </h2>
//               <button
//                 onClick={() => setLogs([])}
//                 className="text-sm text-dark-5 hover:text-dark"
//               >
//                 Clear Logs
//               </button>
//             </div>

//             <div className="flex-1 rounded-lg bg-dark border border-dark-3 p-4 font-mono text-sm text-white min-h-[500px] max-h-[500px] overflow-hidden flex flex-col">
//               <div
//                 ref={logsRef}
//                 className="flex-1 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-dark-4 scrollbar-track-dark-2"
//               >
//                 {logs.length === 0 ? (
//                   <div className="text-dark-5 italic">
//                     No logs yet. Start the core to see system logs.
//                   </div>
//                 ) : (
//                   logs.map((log, index) => (
//                     <div
//                       key={index}
//                       className={`${
//                         log.includes("successfully") || log.includes("running")
//                           ? "text-green-light-2"
//                           : log.includes("error") || log.includes("failed")
//                             ? "text-red-light-2"
//                             : log.includes("warning") ||
//                                 log.includes("Stopping")
//                               ? "text-yellow-light-DEFAULT"
//                               : log.startsWith("[") && log.includes("$")
//                                 ? "text-blue-light-2"
//                                 : "text-gray-3"
//                       }`}
//                     >
//                       {log}
//                     </div>
//                   ))
//                 )}
//               </div>
//             </div>
//           </div>

//           {/* Command Input Window */}
//           <div className="flex flex-col">
//             <div className="mb-3">
//               <h2 className="text-lg font-semibold text-dark dark:text-white">
//                 Command Interface
//               </h2>
//               <p className="text-sm text-dark-5 dark:text-dark-6">
//                 Type &apos;help&apos; for available commands
//               </p>
//             </div>

//             <div className="flex-1 rounded-lg bg-dark border border-dark-3 font-mono text-sm text-white min-h-[500px] max-h-[500px] flex flex-col">
//               {/* Command History Display */}
//               <div className="flex-1 p-4 overflow-y-auto space-y-1 scrollbar-thin scrollbar-thumb-dark-4 scrollbar-track-dark-2">
//                 {commandHistory.map((cmd, index) => (
//                   <div key={index} className="text-blue-light-2">
//                     $ {cmd}
//                   </div>
//                 ))}
//               </div>

//               {/* Command Input */}
//               <div className="border-t border-dark-3 p-4">
//                 <div className="flex items-center">
//                   <span className="text-green-light-2 mr-2">$</span>
//                   <input
//                     ref={commandInputRef}
//                     type="text"
//                     value={command}
//                     onChange={(e) => setCommand(e.target.value)}
//                     onKeyDown={handleKeyDown}
//                     placeholder="Enter command..."
//                     className="flex-1 bg-transparent text-white placeholder-dark-5 outline-none"
//                     autoFocus
//                   />
//                   <button
//                     onClick={executeCommand}
//                     disabled={!command.trim()}
//                     className="ml-2 rounded bg-primary px-3 py-1 text-xs font-medium text-white disabled:bg-dark-4 disabled:text-dark-6 hover:bg-primary/90"
//                   >
//                     Execute
//                   </button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Network Functions Status */}
//         {coreStatus === "running" && (
//           <div className="mt-6">
//             <h3 className="mb-4 text-lg font-semibold text-dark dark:text-white">
//               Network Functions Status
//             </h3>
//             <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
//               {[
//                 {
//                   name: "AMF",
//                   status: "active",
//                   description: "Access and Mobility Management",
//                 },
//                 {
//                   name: "SMF",
//                   status: "active",
//                   description: "Session Management",
//                 },
//                 {
//                   name: "UPF",
//                   status: "active",
//                   description: "User Plane Function",
//                 },
//                 {
//                   name: "AUSF",
//                   status: "active",
//                   description: "Authentication Server",
//                 },
//                 {
//                   name: "UDM",
//                   status: "active",
//                   description: "Unified Data Management",
//                 },
//                 {
//                   name: "PCF",
//                   status: "active",
//                   description: "Policy Control",
//                 },
//                 {
//                   name: "NRF",
//                   status: "active",
//                   description: "Network Repository",
//                 },
//                 {
//                   name: ranType.toUpperCase(),
//                   status: "active",
//                   description: "Radio Access Network",
//                 },
//               ].map((nf) => (
//                 <div
//                   key={nf.name}
//                   className="rounded-lg bg-white dark:bg-dark-2 p-4 shadow-card"
//                 >
//                   <div className="flex items-center justify-between mb-2">
//                     <h4 className="font-semibold text-dark dark:text-white">
//                       {nf.name}
//                     </h4>
//                     <div className="h-2 w-2 rounded-full bg-green-DEFAULT"></div>
//                   </div>
//                   <p className="text-xs text-dark-5 dark:text-dark-6">
//                     {nf.description}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }
