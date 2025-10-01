import React from "react";
import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function ChartPie({ users }) {
  // Count each role dynamically
  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  // Convert counts to chart data
  const data = Object.entries(roleCounts).map(([role, count]) => ({
    name: role.charAt(0).toUpperCase() + role.slice(1),
    value: count
  }));

  const COLORS = ["#0088FE", "#FF8042", "#82ca9d", "#FFBB28", "#AA336A"];

  return (
    <PieChart width={300} height={250}>
      <Pie
        data={data}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius={80}
        label
      >
        {data.map((entry, i) => (
          <Cell key={i} fill={COLORS[i % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
      <Legend />
    </PieChart>
  );
}
