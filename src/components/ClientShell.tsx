"use client";

import SmoothScroll from "@/components/SmoothScroll";
import Navbar from "@/components/Navbar";
import SideIndex from "@/components/SideIndex";

export default function ClientShell({ children }: { children: React.ReactNode }) {
  return (
    <SmoothScroll isBooting={false}>
      <Navbar />
      <SideIndex />
      <main id="main-content" className="w-full flex flex-col flex-1">
        {children}
      </main>
    </SmoothScroll>
  );
}
