"use client";

import React from "react";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

// 5G terminology definitions
const terminology: Record<string, string> = {
  // Core Network
  "5G Core": "The central network that manages all 5G services, user authentication, and data routing",
  "gNB": "5G NodeB - The radio base station that provides wireless connectivity to user devices",
  "gNodeB": "5G NodeB - The radio base station that provides wireless connectivity to user devices",
  "UE": "User Equipment - Any device (phone, tablet, IoT device) that connects to the 5G network",
  "SUPI": "Subscription Permanent Identifier - A unique permanent identifier for each subscriber",
  "DNN": "Data Network Name - Identifies which data network (like internet) the UE wants to connect to",
  
  // Network Slicing
  "SST": "Slice/Service Type - Defines the type of network slice (1=eMBB, 2=URLLC, 3=mMTC)",
  "SD": "Slice Differentiator - Additional identifier to distinguish slices of the same type",
  "eMBB": "Enhanced Mobile Broadband - High-speed data services like video streaming",
  "URLLC": "Ultra-Reliable Low-Latency Communication - Critical applications like autonomous vehicles",
  "mMTC": "Massive Machine Type Communication - IoT devices and sensors",
  
  // Technical Terms
  "TUN": "Tunnel Interface - Virtual network interface that routes data between UE and internet",
  "PDU Session": "Protocol Data Unit Session - Data connection between UE and external network",
  "RRC": "Radio Resource Control - Protocol for managing radio connections",
  "NAS": "Non-Access Stratum - Protocol for communication between UE and core network",
  "UERANSIM": "An open-source 5G UE and RAN simulator for testing 5G networks",
  "RFSIM": "RF Simulator - Simulates radio frequency communications without actual radio hardware",
  
  // Network Functions
  "AMF": "Access and Mobility Management Function - Manages UE registration and mobility",
  "SMF": "Session Management Function - Manages PDU sessions and IP address allocation",
  "UPF": "User Plane Function - Routes user data packets to/from external networks",
  "AUSF": "Authentication Server Function - Handles user authentication",
  "UDM": "Unified Data Management - Stores subscriber data and profiles",
  "PCF": "Policy Control Function - Manages network policies and QoS",
  "NRF": "Network Repository Function - Service discovery for network functions",
  
  // Technical Protocols
  "PLMN": "Public Land Mobile Network - Identifies a specific mobile network operator",
  "IMSI": "International Mobile Subscriber Identity - Unique identifier stored on SIM card",
  "Ping": "Network connectivity test that measures round-trip time to a destination",
  "PCAP": "Packet Capture - Recording network packets for analysis and debugging"
};

interface TermTooltipProps {
  term: string;
  children: React.ReactNode;
  className?: string;
  customExplanation?: string;
}

export const TermTooltip: React.FC<TermTooltipProps> = ({ 
  term, 
  children, 
  className = "",
  customExplanation 
}) => {
  const explanation = customExplanation || terminology[term];
  
  if (!explanation) {
    // If no explanation is found, just render children without tooltip
    return <>{children}</>;
  }

  return (
    <TooltipProvider>
      <Tooltip>
        <TooltipTrigger asChild>
          <span 
            className={`cursor-help underline decoration-dotted decoration-blue-500 hover:decoration-solid ${className}`}
          >
            {children}
          </span>
        </TooltipTrigger>
        <TooltipContent 
          className="max-w-xs bg-slate-800 text-white border border-slate-600 shadow-lg"
          side="top"
        >
          <div className="text-sm leading-relaxed">{explanation}</div>
        </TooltipContent>
      </Tooltip>
    </TooltipProvider>
  );
};

// Convenience component for common 5G terms
export const Term: React.FC<{ children: string; explanation?: string }> = ({ 
  children, 
  explanation 
}) => (
  <TermTooltip term={children} customExplanation={explanation}>
    {children}
  </TermTooltip>
);
