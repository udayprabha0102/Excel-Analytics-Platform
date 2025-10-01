import React, { useEffect, useRef } from "react";
import * as echarts from "echarts";
import "echarts-gl";

export default function ChartBar3D({ users = [] }) {
  const chartRef = useRef(null);

  useEffect(() => {
    if (!chartRef.current) return;
    const chart = echarts.init(chartRef.current, null, { renderer: 'canvas' });

    const roleCounts = users.reduce((acc, u) => {
      acc[u.role] = (acc[u.role] || 0) + 1;
      return acc;
    }, {});

    const categories = Object.keys(roleCounts);
    const data = categories.map((c) => ({ name: c.charAt(0).toUpperCase() + c.slice(1), value: roleCounts[c] }));

    
    const seriesData = data.map(d => [d.name, "count", d.value]);

    const option = {
      title: { text: "3D Role Distribution", left: "center" },
      tooltip: {},
      xAxis3D: { type: "category", data: data.map(d => d.name) },
      yAxis3D: { type: "category", data: ["count"] },
      zAxis3D: { type: "value" },
      grid3D: {
        boxWidth: 200,
        boxDepth: 40,
        viewControl: { projection: "orthographic" },
        light: { main: { intensity: 1.2 }, ambient: { intensity: 0.3 } }
      },
      series: [{
        type: "bar3D",
        data: seriesData,
        shading: "lambert",
        label: { show: true, formatter: p => String(p.value[2]) }
      }]
    };

    chart.setOption(option);

    const handleResize = () => chart.resize();
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
      chart.dispose();
    };
  }, [users]);

  return (
    <div style={{ width: "100%", height: 420 }}>
      <div ref={chartRef} style={{ width: "100%", height: "100%" }} />
    </div>
  );
}
