import React from "react";

function StubPage({ title, description }) {
  return (
    <div className="flex h-[80vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      <p className="mt-2 text-slate-500">{description}</p>
      <div className="mt-8 rounded-xl bg-slate-100 p-8 border border-slate-200 border-dashed text-slate-400">
        Future integration point for backend APIs
      </div>
    </div>
  );
}

export function SensorData() {
  return <StubPage title="Live Sensor Data" description="Tabular and graphical view of real-time ESP8266 sensory input." />;
}

export function Weather() {
  return <StubPage title="Weather Intelligence" description="Detailed forecast breakdown with emphasis on rain prediction." />;
}

export function IrrigationControl() {
  return <StubPage title="Irrigation Control" description="Advanced manual controls, timezone scheduling, and auto-logic configuration." />;
}

export function History() {
  return <StubPage title="Historical Analytics" description="Timeline of irrigation events and sensor data history." />;
}

export function Settings() {
  return <StubPage title="System Settings" description="Moisture threshold configuration, notifications, and language." />;
}
