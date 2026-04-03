import React from "react";
import { Outlet } from "react-router-dom";
import { Sidebar } from "./Sidebar";
import { Navbar } from "./Navbar";
import { BackgroundAnimation } from "./BackgroundAnimation";

export function Layout() {
  return (
    <div className="flex min-h-screen w-full flex-col md:flex-row relative">
      <BackgroundAnimation />
      <Sidebar className="shadow-2xl md:shadow-none" />
      <div className="flex flex-1 flex-col overflow-hidden bg-slate-50/70 backdrop-blur-[2px]">
        <Navbar />
        <main className="flex-1 overflow-y-auto p-4 md:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
