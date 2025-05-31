import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";
import { useSensorDataContext } from "../Context/SensorDataContext";

export default function SensorChartWrapper() {
  const { sensorData } = useSensorDataContext();

  return <SensorChart data={sensorData} />;
}

function SensorChart({ data }) {
  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body">
        <h2 className="card-title">Soil Moisture Readings Over Time</h2>
        {/* Used Recharts for the line chart: https://recharts.org/en-US/examples */}
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="time" />
            <YAxis yAxisId="moisture" domain={[0, 100]} />
            <YAxis yAxisId="temp" orientation="right" domain={[15, 30]} />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="soilMoisture1"
              stroke="#8884d8"
              name="Moisture Sensor 1 (%)"
              yAxisId="moisture"
            />
            <Line
              type="monotone"
              dataKey="soilMoisture2"
              stroke="#82ca9d"
              name="Moisture Sensor 2 (%)"
              yAxisId="moisture"
            />
            <Line
              type="monotone"
              dataKey="temperature"
              stroke="#ff7300"
              name="Temperature (°C)"
              yAxisId="temp"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}