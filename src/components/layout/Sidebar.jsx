import React, { useState } from "react";
import { NavLink } from "react-router-dom";
import { 
  LayoutDashboard, 
  Activity, 
  CloudRain, 
  Droplets, 
  History, 
  Settings,
  Menu,
  X,
  Sprout
} from "lucide-react";
import { cn } from "../../lib/utils";

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Live Sensor Data", href: "/sensors", icon: Activity },
  { name: "Weather Intelligence", href: "/weather", icon: CloudRain },
  { name: "Irrigation Control", href: "/control", icon: Droplets },
  { name: "Historical Analytics", href: "/history", icon: History },
  { name: "Settings", href: "/settings", icon: Settings },
];

export function Sidebar({ className }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Mobile Menu Toggle */}
      <div className="flex h-16 shrink-0 items-center border-b border-slate-200 bg-brand-green px-4 text-white md:hidden">
        <button 
          onClick={() => setIsOpen(!isOpen)}
          className="mr-2 rounded p-1 hover:bg-black/10"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
        <Sprout className="mr-2 h-6 w-6" />
        <span className="font-semibold tracking-tight">SmartFarm</span>
      </div>

      <nav
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex w-64 flex-col bg-slate-900 transition-transform duration-300 ease-in-out md:static md:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full",
          className
        )}
      >
        <div className="hidden h-16 shrink-0 items-center justify-center bg-brand-green px-6 md:flex">
          <Sprout className="mr-2 h-6 w-6 text-white" />
          <span className="text-xl font-bold tracking-tight text-white">SmartFarm</span>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto pt-4">
          <ul className="flex flex-col gap-1 px-3">
            {navItems.map((item) => (
              <li key={item.name}>
                <NavLink
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    cn(
                      "group flex items-center rounded-md px-3 py-2.5 text-sm font-medium transition-all duration-200",
                      isActive
                        ? "bg-brand-green text-white"
                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                    )
                  }
                >
                  <item.icon className="mr-3 h-5 w-5 shrink-0" />
                  {item.name}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* Mobile Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 z-30 bg-black/50 backdrop-blur-sm md:hidden"
          onClick={() => setIsOpen(false)}
        />
      )}
    </>
  );
}
