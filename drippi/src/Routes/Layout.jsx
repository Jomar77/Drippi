import React, { useState } from "react";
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
import { CircleAlert, Droplet, ThermometerSun, Leaf } from "lucide-react";

export default function Layout() {
  const Layout = () => {

    
    const [sensorData, setSensorData] = useState([
      { time: "9:00", soilMoisture: 35, airTemp: 22, wateringStatus: "Dry" },
      { time: "10:00", soilMoisture: 40, airTemp: 23, wateringStatus: "Dry" },
      {
        time: "11:00",
        soilMoisture: 45,
        airTemp: 24,
        wateringStatus: "Watering",
      },
      { time: "12:00", soilMoisture: 65, airTemp: 25, wateringStatus: "Moist" },
      {
        time: "13:00",
        soilMoisture: 70,
        airTemp: 28,
        wateringStatus: "Watering",
      },
    ]);

    const currentReading = sensorData[sensorData.length - 1];

    const getStatusColor = (status) => {
      switch (status) {
        case "Watering":
          return "badge-primary";
        case "Dry":
          return "badge-error";
        case "Moist":
          return "badge-success";
        default:
          return "badge-neutral";
      }
    };

    return (
      <div className="container mx-auto px-4 py-6 max-w-4xl">
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold text-primary">
            Plant Watering System Dashboard
          </h1>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="card-title flex items-center">
                <ThermometerSun className="mr-2" />
                Air Temperature
              </div>
              <div className="text-4xl font-bold text-primary">
                {currentReading.airTemp}°C
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="card-title flex items-center">
                <Leaf className="mr-2" />
                Soil Moisture
              </div>
              <div className="text-4xl font-bold text-secondary">
                {currentReading.soilMoisture}%
              </div>
            </div>
          </div>

          <div className="card bg-base-100 shadow-xl">
            <div className="card-body items-center text-center">
              <div className="card-title flex items-center">
                <Droplet className="mr-2" />
                Watering Status
              </div>
              <div
                className={`badge ${getStatusColor(
                  currentReading.wateringStatus
                )} gap-2 text-xl`}
              >
                {currentReading.wateringStatus}
              </div>
            </div>
          </div>
        </div>

        <div className="card bg-base-100 shadow-xl">
          <div className="card-body">
            <h2 className="card-title">Sensor Readings Over Time</h2>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={sensorData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line
                  type="monotone"
                  dataKey="soilMoisture"
                  stroke="#8884d8"
                  name="Soil Moisture (%)"
                />
                <Line
                  type="monotone"
                  dataKey="airTemp"
                  stroke="#82ca9d"
                  name="Air Temperature (°C)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    );
  };
}
