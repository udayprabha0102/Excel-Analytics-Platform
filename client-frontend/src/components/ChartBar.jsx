import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";

export default function ChartBar({ users }) {
  // Count each role dynamically
  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(roleCounts).map(([role, count]) => ({
    name: role.charAt(0).toUpperCase() + role.slice(1),
    count,
  }));

  return (
    <BarChart width={450} height={280} data={data}>
      <CartesianGrid strokeDasharray="3 3" stroke="#ddd" />
      <XAxis dataKey="name" />
      <YAxis allowDecimals={false} />
      <Tooltip />
      <Legend />

      {/* 3D Gradient Effect */}
      <defs>
        <linearGradient id="barGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="5%" stopColor="#42a5f5" stopOpacity={0.9} />
          <stop offset="95%" stopColor="#1565c0" stopOpacity={0.9} />
        </linearGradient>
        <filter id="shadow" height="200%">
          <feDropShadow
            dx="3"
            dy="3"
            stdDeviation="4"
            floodColor="rgba(0,0,0,0.4)"
          />
        </filter>
      </defs>

      <Bar
        dataKey="count"
        fill="url(#barGradient)"
        radius={[8, 8, 0, 0]}   
        barSize={50}
        style={{ filter: "url(#shadow)" }}
      />
    </BarChart>
  );
}
