import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function ChartPie2D({ users }) {
  // Count roles dynamically
  const roleCounts = users.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  // Format data for recharts
  const data = Object.entries(roleCounts).map(([role, count]) => ({
    name: role.charAt(0).toUpperCase() + role.slice(1),
    value: count,
  }));

  const COLORS = ["#0088FE", "#FF8042", "#82ca9d", "#FFBB28", "#AA336A"];

  return (
    <PieChart width={350} height={300}>
      <Pie
        data={data}
        dataKey="value"
        cx="50%"
        cy="50%"
        outerRadius={100}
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
