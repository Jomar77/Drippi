import React from "react";
import useSensorData from "../Hooks/SensorHook";
import MoistureSensorCard from "../components/MoistureSensorCard";
import TemperatureCard from "../components/TemperatureCard";
import SensorChart from "../components/SensorChart";

export default function Layout() {
  const { currentReading = {}, sensorData, connectionStatus } = useSensorData();

  // Provide default values to avoid undefined errors
  const {
    soilMoisture1 = 0,
    soilMoisture2 = 0,
    wateringStatus1 = "",
    wateringStatus2 = "",
    temperature = 0,
  } = currentReading || {};

  return (
    <div className="container mx-auto px-4 py-6 max-w-4xl">
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-primary">
          Plant Watering System Dashboard
        </h1>
        <p className="text-sm text-gray-500">Monitoring two soil moisture sensors</p>
        
        {/* Network status indicator */}
        <div className="mt-2">
          <span className={`badge ${connectionStatus === "connected" ? "badge-success" : connectionStatus === "connecting" ? "badge-warning" : "badge-error"}`}>
            {connectionStatus === "connected" ? "Connected to Pi" : 
             connectionStatus === "connecting" ? "Connecting..." : "Disconnected"}
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <MoistureSensorCard 
          sensorNumber={1} 
          value={soilMoisture1} 
          status={wateringStatus1}
          connectionStatus={connectionStatus}
        />
        
        <MoistureSensorCard 
          sensorNumber={2} 
          value={soilMoisture2} 
          status={wateringStatus2}
          connectionStatus={connectionStatus}
        />
        
        <TemperatureCard 
          temperature={temperature}
          connectionStatus={connectionStatus}
        />
      </div>

      <SensorChart data={sensorData} connectionStatus={connectionStatus} />
    </div>
  );
}
