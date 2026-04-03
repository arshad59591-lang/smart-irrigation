import React from "react";
import { Bell, User } from "lucide-react";

export function Navbar() {
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-slate-200 bg-white/80 px-6 backdrop-blur-md">
      <div className="flex items-center gap-4 text-sm font-medium text-slate-500">
        <span className="hidden sm:inline-block">{currentDate}</span>
      </div>
      <div className="flex items-center gap-4">
        <button className="relative rounded-full p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900">
          <Bell className="h-5 w-5" />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
        </button>
        <button className="flex h-8 w-8 items-center justify-center rounded-full bg-brand-green text-white">
          <User className="h-4 w-4" />
        </button>
      </div>
    </header>
  );
}
