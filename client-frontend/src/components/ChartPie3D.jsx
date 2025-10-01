import React, { useRef, useEffect, useState } from "react";
import ReactECharts from "echarts-for-react";
import jsPDF from "jspdf";
import api from "../services/api";

export default function ChartPie3D({ users, option }) {
  const chartRef = useRef();
  const [summary, setSummary] = useState("");

  useEffect(() => {
    if (users && users.length > 0) {
      api.post("/summarize", { data: users })
        .then(async (res) => {
          setSummary(res.data.summary);

          // Save to history
          await api.post("/history", {
            userId: localStorage.getItem("userId"),
            fileName: "Users Dataset",
            chartType: "Pie 3D",
            summary: res.data.summary,
          });
        })
        .catch((err) => console.error("AI summary error:", err.message));
    }
  }, [users]);

  // Download as PNG
  const downloadPNG = () => {
    const inst = chartRef.current?.getEchartsInstance();
    if (!inst) return alert("Chart not ready");
    const img = inst.getDataURL({ type: "png", pixelRatio: 2, backgroundColor: "#fff" });
    const a = document.createElement("a");
    a.href = img;
    a.download = "chart.png";
    a.click();
  };

  // Download as PDF
  const downloadPDF = () => {
    const inst = chartRef.current?.getEchartsInstance();
    if (!inst) return alert("Chart not ready");
    const img = inst.getDataURL({ type: "png", pixelRatio: 2 });
    const pdf = new jsPDF({ orientation: "landscape" });
    pdf.addImage(img, "PNG", 10, 10, 280, 150);
    pdf.save("chart.pdf");
  };

  return (
    <div>
      <button onClick={downloadPNG}>Download PNG</button>
      <button onClick={downloadPDF}>Download PDF</button>

      <ReactECharts ref={chartRef} option={option} style={{ height: 400 }} />

      <div style={{ marginTop: "1rem", padding: "1rem", background: "#f5f5f5", borderRadius: "8px" }}>
        <h3>AI Summary</h3>
        <p>{summary || "Generating insights..."}</p>
      </div>
    </div>
  );
}
