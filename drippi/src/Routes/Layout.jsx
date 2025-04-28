import React, { useState, useEffect } from "react";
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
  const [currentReading, setCurrentReading] = useState({
    airTemp: 0,
    soilMoisture: 0,
    wateringStatus: "Unknown"
  });
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/moisture")
        .then((response) => response.json())
        .then((data) => {
          // Convert string to number if needed
          const moistureValue = parseInt(data.moisture, 10) || 0;
          const newAirTemp = Math.round((20 + Math.random() * 5) * 10) / 10; 
          
          // Update current reading with fetched data
          setCurrentReading(prevState => ({
            ...prevState,
            soilMoisture: moistureValue,
            wateringStatus: determineWateringStatus(moistureValue),
            airTemp:  newAirTemp
          }));
          
          // Add data point to history for chart using the SAME moisture value
          setSensorData(prevData => {
            const newData = [...prevData, {
              time: new Date().toLocaleTimeString(),
              soilMoisture: moistureValue,
              airTemp:  newAirTemp// Use current state to avoid stale data
            }];
            // Keep last 20 readings for the chart
            return newData.slice(-20);
          });
        })
        .catch((err) => console.error(err));
    }, 1000);

    return () => clearInterval(interval);
  }, []); // Remove dependency to avoid circular updates

  // Helper function to determine watering status based on moisture level
  const determineWateringStatus = (moisture) => {
    if (moisture < 30) return "Dry";
    if (moisture > 70) return "Watering";
    return "Moist";
  };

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
}
