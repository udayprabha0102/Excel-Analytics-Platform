import React, { useState } from "react";
import ReactECharts from "echarts-for-react";
import "echarts-gl"; // enable 3D
import {
  Box,
  Slider,
  Typography,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from "@mui/material";

export default function ChartPie3DInteractive({ users }) {
  const safeUsers = Array.isArray(users) ? users : [];

  // Count roles dynamically
  const roleCounts = safeUsers.reduce((acc, u) => {
    acc[u.role] = (acc[u.role] || 0) + 1;
    return acc;
  }, {});

  const data = Object.entries(roleCounts).map(([role, count]) => ({
    name: role,
    value: count,
  }));

  // UI State
  const [rotation, setRotation] = useState(45);
  const [innerRadius, setInnerRadius] = useState(30);
  const [outerRadius, setOuterRadius] = useState(70);
  const [roseType, setRoseType] = useState("radius");

  const option = {
    tooltip: { trigger: "item", formatter: "{b}: {c} ({d}%)" },
    legend: { orient: "vertical", left: 10, data: data.map((d) => d.name) },
    series: [
      {
        type: "pie",
        radius: [`${innerRadius}%`, `${outerRadius}%`],
        roseType,
        startAngle: rotation, 
        label: {
          show: true,
          formatter: "{b}: {c}",
        },
        itemStyle: {
          shadowBlur: 80,
          shadowOffsetX: 5,
          shadowOffsetY: 5,
          shadowColor: "rgba(0, 0, 0, 0.3)",
        },
        data,
      },
    ],
  };

  return (
    <Box>
      <Box sx={{ display: "flex", gap: 2, mb: 2 }}>
        {/* Rotation Control */}
        <Box>
          <Typography gutterBottom>Rotation</Typography>
          <Slider
            value={rotation}
            onChange={(e, val) => setRotation(val)}
            min={0}
            max={360}
            step={5}
          />
        </Box>

        {/* Inner Radius */}
        <Box>
          <Typography gutterBottom>Inner Radius</Typography>
          <Slider
            value={innerRadius}
            onChange={(e, val) => setInnerRadius(val)}
            min={0}
            max={70}
            step={5}
          />
        </Box>

        {/* Outer Radius */}
        <Box>
          <Typography gutterBottom>Outer Radius</Typography>
          <Slider
            value={outerRadius}
            onChange={(e, val) => setOuterRadius(val)}
            min={30}
            max={100}
            step={5}
          />
        </Box>

        {/* Rose Type Selector */}
        <FormControl>
          <InputLabel>Rose Type</InputLabel>
          <Select value={roseType} onChange={(e) => setRoseType(e.target.value)}>
            <MenuItem value="radius">Radius</MenuItem>
            <MenuItem value="area">Area</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Chart */}
      <ReactECharts option={option} style={{ height: "500px", width: "100%" }} />
    </Box>
  );
}
