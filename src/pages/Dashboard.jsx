import React, { useState } from "react";
import { 
  Droplets, 
  Thermometer, 
  Wind, 
  CloudRain, 
  Power, 
  Settings2,
  AlertTriangle,
  Info,
  CheckCircle2
} from "lucide-react";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/Card";
import { ChartContainer } from "../components/ui/ChartContainer";
import { cn } from "../lib/utils";

const mockTrendData = [
  { time: "06:00", moisture: 30 },
  { time: "08:00", moisture: 28 },
  { time: "10:00", moisture: 25 },
  { time: "12:00", moisture: 45 }, // Irrigation happened
  { time: "14:00", moisture: 42 },
  { time: "16:00", moisture: 40 },
  { time: "18:00", moisture: 38 },
];

export function Dashboard() {
  const [isAutoMode, setIsAutoMode] = useState(true);
  const [isIrrigationOn, setIsIrrigationOn] = useState(false);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-sm text-slate-500 mt-1">Monitor farm health and control irrigation.</p>
      </div>

      {/* Top Metrics Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {/* Soil Moisture */}
        <Card className="hover:-translate-y-1 transition-transform border-l-4 border-l-brand-yellow">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-slate-600">Soil Moisture</p>
              <Droplets className="h-4 w-4 text-brand-yellow" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-slate-900">38%</h2>
              <span className="text-xs font-semibold text-brand-yellow bg-brand-yellow/10 px-2 py-0.5 rounded-full">Low</span>
            </div>
          </CardContent>
        </Card>

        {/* Temperature */}
        <Card className="hover:-translate-y-1 transition-transform border-l-4 border-l-brand-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-slate-600">Temperature</p>
              <Thermometer className="h-4 w-4 text-brand-green" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-slate-900">24°C</h2>
              <span className="text-xs font-semibold text-brand-green bg-brand-green/10 px-2 py-0.5 rounded-full">Optimal</span>
            </div>
          </CardContent>
        </Card>

        {/* Humidity */}
        <Card className="hover:-translate-y-1 transition-transform border-l-4 border-l-brand-green">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-slate-600">Humidity</p>
              <Wind className="h-4 w-4 text-brand-green" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-slate-900">62%</h2>
              <span className="text-xs font-semibold text-brand-green bg-brand-green/10 px-2 py-0.5 rounded-full">Optimal</span>
            </div>
          </CardContent>
        </Card>

        {/* Rain Probability */}
        <Card className="hover:-translate-y-1 transition-transform border-l-4 border-l-brand-blue">
          <CardContent className="p-6">
            <div className="flex items-center justify-between space-y-0 pb-2">
              <p className="text-sm font-medium text-slate-600">Rain Probability</p>
              <CloudRain className="h-4 w-4 text-brand-blue" />
            </div>
            <div className="flex items-baseline gap-2">
              <h2 className="text-3xl font-bold text-slate-900">85%</h2>
              <span className="text-xs font-semibold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded-full">High</span>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 md:grid-cols-7">
        {/* Main Workspace: Charts & Control */}
        <div className="flex flex-col gap-6 md:col-span-5">
          
          {/* Smart Irrigation Control Panel */}
          <Card className={cn("overflow-hidden border-2 transition-colors duration-500", isIrrigationOn ? "border-brand-green shadow-brand-green/20" : "border-slate-200")}>
            <div className="bg-slate-50 border-b border-slate-100 p-4 sm:px-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg flex items-center gap-2 text-slate-900">
                  <Settings2 className="h-5 w-5 text-slate-500" />
                  Irrigation Control Panel
                </h3>
              </div>
              <div className="flex items-center gap-2 bg-slate-200/50 p-1 rounded-lg">
                <button 
                  onClick={() => setIsAutoMode(true)}
                  className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-all", isAutoMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                  Auto
                </button>
                <button 
                  onClick={() => setIsAutoMode(false)}
                  className={cn("px-4 py-1.5 rounded-md text-sm font-medium transition-all", !isAutoMode ? "bg-white text-slate-900 shadow-sm" : "text-slate-500 hover:text-slate-700")}
                >
                  Manual
                </button>
              </div>
            </div>
            
            <CardContent className="p-6">
              <div className="flex flex-col md:flex-row items-center justify-between gap-8">
                
                <div className="flex-1 space-y-4 w-full">
                  <div className="flex items-center gap-3">
                    <div className={cn("h-3 w-3 rounded-full animate-pulse", isIrrigationOn ? "bg-brand-green" : "bg-slate-300")} />
                    <span className="text-sm font-medium uppercase tracking-wider text-slate-500">System Status</span>
                  </div>
                  
                  <div>
                    <div className="flex items-center gap-4">
                      <span className={cn("text-4xl font-black tracking-tight", isIrrigationOn ? "text-brand-green" : "text-slate-400")}>
                        {isIrrigationOn ? "ON" : "OFF"}
                      </span>
                      {isAutoMode && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-brand-blue/10 px-3 py-1 text-sm font-semibold text-brand-blue">
                          <CheckCircle2 className="h-4 w-4" /> AI Deciding
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="rounded-lg bg-slate-50 p-4 border border-slate-100 flex items-start gap-3">
                    <Info className="h-5 w-5 text-brand-blue shrink-0 mt-0.5" />
                    <div>
                      <p className="text-sm font-medium text-slate-900">Current AI Decision Reason:</p>
                      <p className="text-sm text-slate-600 mt-1">
                        "Soil moisture (38%) is below threshold, but irrigation is <strong>PAUSED</strong> because of high rain probability (85%) in the next 2 hours."
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0">
                  <button 
                    onClick={() => {
                      if (!isAutoMode) {
                        setIsIrrigationOn(!isIrrigationOn);
                      }
                    }}
                    disabled={isAutoMode}
                    className={cn(
                      "flex h-32 w-32 flex-col items-center justify-center gap-2 rounded-full border-4 shadow-lg transition-all duration-300 ease-in-out hover:scale-105 active:scale-95 disabled:hover:scale-100 disabled:opacity-50",
                      isIrrigationOn 
                        ? "border-brand-green/20 bg-brand-green text-white hover:bg-brand-green/90 shadow-brand-green/30" 
                        : "border-slate-100 bg-white text-slate-400 hover:bg-slate-50"
                    )}
                  >
                    <Power className={cn("h-10 w-10", isIrrigationOn ? "text-white" : "text-slate-400")} />
                    <span className="font-bold">{isIrrigationOn ? "Stop" : "Start"} Pump</span>
                  </button>
                  {isAutoMode && <p className="text-center text-xs text-slate-400 mt-4">Switch to Manual to override</p>}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Data Visualization */}
          <Card>
            <CardHeader>
              <CardTitle>Soil Moisture Trend (Today)</CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer height={300}>
                <LineChart data={mockTrendData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                  <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dy={10} />
                  <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} domain={[0, 100]} />
                  <Tooltip 
                    contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                    itemStyle={{ color: '#0f172a', fontWeight: 'bold' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="moisture" 
                    stroke="#22c55e" 
                    strokeWidth={4}
                    dot={{ fill: "#22c55e", strokeWidth: 2, r: 4 }}
                    activeDot={{ r: 8 }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

        </div>

        {/* Sidebar panels */}
        <div className="flex flex-col gap-6 md:col-span-2">
          
          {/* Weather Panel */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center justify-between">
                Upcoming Weather
                <CloudRain className="h-4 w-4 text-brand-blue" />
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4 pt-2">
                {[
                  { time: "In 2 hrs", temp: "22°", rain: "80%", icon: CloudRain, color: "text-brand-blue" },
                  { time: "In 4 hrs", temp: "21°", rain: "90%", icon: CloudRain, color: "text-brand-blue" },
                  { time: "In 6 hrs", temp: "20°", rain: "30%", icon: CloudRain, color: "text-slate-400" },
                ].map((forecast, i) => (
                  <div key={i} className="flex items-center justify-between rounded-lg p-2 hover:bg-slate-50 transition-colors">
                    <span className="text-sm font-medium text-slate-600 w-16">{forecast.time}</span>
                    <forecast.icon className={cn("h-5 w-5", forecast.color)} />
                    <span className="text-sm font-bold text-slate-900">{forecast.temp}</span>
                    <span className="text-xs font-semibold text-brand-blue bg-brand-blue/10 px-2 py-0.5 rounded w-12 text-center text-blue">{forecast.rain}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Alerts Feed */}
          <Card className="flex-1">
            <CardHeader className="pb-2">
              <CardTitle className="text-base flex items-center justify-between">
                System Logs
                <AlertTriangle className="h-4 w-4 text-brand-yellow" />
              </CardTitle>
            </CardHeader>
            <CardContent className="px-2">
              <div className="space-y-1">
                {[
                  { id: 1, type: "info", title: "Irrigation Skipped", time: "10 mins ago", color: "bg-brand-blue/10 text-brand-blue", icon: Info },
                  { id: 2, type: "success", title: "Pump Auto-Stopped", time: "12:30 PM", color: "bg-brand-green/10 text-brand-green", icon: CheckCircle2 },
                  { id: 3, type: "warning", title: "Moisture Dropping", time: "10:15 AM", color: "bg-brand-yellow/10 text-brand-yellow", icon: AlertTriangle },
                ].map((log) => (
                   <div key={log.id} className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors">
                    <div className={cn("p-1.5 rounded-full mt-0.5", log.color)}>
                      <log.icon className="h-4 w-4" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-slate-900">{log.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5">{log.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </div>
      </div>
    </div>
  );
}
