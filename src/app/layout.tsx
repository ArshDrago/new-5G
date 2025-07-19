"use client";

import "@/css/satoshi.css";
import "@/css/style.css";

import { Sidebar } from "@/components/Layouts/sidebar";

import "flatpickr/dist/flatpickr.min.css";
import "jsvectormap/dist/jsvectormap.css";
import { Header } from "@/components/Layouts/header";
import { DashboardInitializer } from "@/components/DashboardInitializer";

import NextTopLoader from "nextjs-toploader";
import { type PropsWithChildren } from "react";
import { Providers } from "./providers";
import { AuthProvider } from "@/contexts/AuthContext";

function AppLayout({ children }: PropsWithChildren) {
  // Landing page always shows without dashboard layout
  return <div className="w-full">{children}</div>;
}

export default function RootLayout({ children }: PropsWithChildren) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Providers>
          <AuthProvider>
            <NextTopLoader color="#5750F1" showSpinner={false} />
            <AppLayout>{children}</AppLayout>
          </AuthProvider>
        </Providers>
      </body>
    </html>
  );
}
