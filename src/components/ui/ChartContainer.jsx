import React from "react";
import { ResponsiveContainer } from "recharts";

export function ChartContainer({ children, height = 300 }) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        {children}
      </ResponsiveContainer>
    </div>
  );
}
