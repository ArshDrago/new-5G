"use client";

import "@/css/satoshi.css";
import "@/css/style.css";

import { Sidebar } from "@/components/Layouts/sidebar";

import "flatpickr/dist/flatpickr.min.css";
import "jsvectormap/dist/jsvectormap.css";
import { Header } from "@/components/Layouts/header";

import NextTopLoader from "nextjs-toploader";
import { type PropsWithChildren } from "react";
import { Providers } from "./providers";
import Signin from "@/components/Auth/Signin";
import { AuthProvider, useAuth } from "@/contexts/AuthContext";

function AppLayout({ children }: PropsWithChildren) {
  const { signedIn } = useAuth();

  return (
    <>
      {signedIn ? (
        <div className="flex min-h-screen">
          <Sidebar />

          <div className="w-full bg-gray-2 dark:bg-[#020d1a]">
            <Header />

            <main className="isolate mx-auto w-full max-w-screen-2xl overflow-hidden p-4 md:p-6 2xl:p-10">
              {children}
            </main>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-center h-screen">
          <div className="w-full max-w-md p-4">
            <Signin />
          </div>
        </div>
      )}
    </>
  );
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
