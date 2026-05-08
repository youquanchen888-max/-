import React, { useState } from "react";
import * as XLSX from "xlsx";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { LineChart, Line, XAxis, YAxis, Tooltip, Legend, CartesianGrid, ResponsiveContainer } from "recharts";

export default function BatteryPlotApp() {
  const [data, setData] = useState([]);
  const [effData, setEffData] = useState([]);

  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (evt) => {
      const binaryStr = evt.target.result;
      const workbook = XLSX.read(binaryStr, { type: "binary" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet);

      /**
       * 期望数据格式（Excel）：
       * Cycle | Capacity | Efficiency
       */
      const formatted = jsonData.map((row) => ({
        cycle: row.Cycle,
        capacity: row.Capacity,
        efficiency: row.Efficiency,
      }));

      setData(formatted);
      setEffData(formatted);
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="p-6 grid gap-6">
      <Card>
        <CardContent className="p-4">
          <h2 className="text-xl font-bold mb-2">电池数据上传</h2>
          <input type="file" accept=".xlsx,.xls" onChange={handleFileUpload} />
          <p className="text-sm text-gray-500 mt-2">
            表格列名需为：Cycle / Capacity / Efficiency
          </p>
        </CardContent>
      </Card>

      {data.length > 0 && (
        <>
          <Card>
            <CardContent className="p-4">
              <h2 className="text-lg font-bold mb-2">循环性能（容量 vs Cycle）</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={data}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="cycle" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="capacity" stroke="#2563eb" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-4">
              <h2 className="text-lg font-bold mb-2">效率曲线（效率 vs Cycle）</h2>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={effData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="cycle" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="efficiency" stroke="#16a34a" />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
