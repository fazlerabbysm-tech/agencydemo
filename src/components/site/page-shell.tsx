"use client";

import Navbar from "@/components/site/navbar";
import Footer from "@/components/site/footer";

interface PageShellProps {
  children: React.ReactNode;
}

export default function PageShell({ children }: PageShellProps) {
  return (
    <div className="min-h-screen flex flex-col text-neutral-900 relative kd-canvas-bg">
      <Navbar />
      <main className="flex-1 relative z-10">{children}</main>
      <Footer />
    </div>
  );
}
