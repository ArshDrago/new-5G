"use client";

import { Sidebar } from "@/components/Layouts/sidebar";
import { Header } from "@/components/Layouts/header";
import { DashboardInitializer } from "@/components/DashboardInitializer";
import { useAuth } from "@/contexts/AuthContext";
import { type PropsWithChildren } from "react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export function DashboardLayout({ children }: PropsWithChildren) {
  // Always show the dashboard layout without authentication checks
  return (
    <div className="flex min-h-screen">
      <Sidebar />

      <div className="w-full bg-gray-2 dark:bg-[#020d1a]">
        <Header />

        <main className="isolate mx-auto w-full max-w-screen-2xl overflow-hidden p-4 md:p-6 2xl:p-10">
          {children}
        </main>
      </div>
    </div>
  );
}
