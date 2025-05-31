import React, { createContext, useContext, useEffect, useState } from "react";
import { getCurrentSoildData } from "../Services/SoilDataServices";
import { convertToMoisturePercentage } from "../utils/sensor";

const SensorDataContext = createContext();

function transformSoilData(rawData) {
  const grouped = {};
  rawData.forEach((item) => {
    const time = new Date(item.date).toLocaleTimeString();
    if (!grouped[time]) grouped[time] = { time };
    if (item.sensorId === 1) {
      grouped[time].soilMoisture1 = convertToMoisturePercentage(item.value);
    }
    if (item.sensorId === 2) {
      grouped[time].soilMoisture2 = convertToMoisturePercentage(item.value);
    }
  });
  return Object.values(grouped).sort((a, b) => a.time.localeCompare(b.time));
}

export function SensorDataProvider({ children }) {
  const [sensorData, setSensorData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getCurrentSoildData(20);
        setSensorData(transformSoilData(data));
      } catch (e) {
        setSensorData([]);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <SensorDataContext.Provider value={{ sensorData, loading }}>
      {children}
    </SensorDataContext.Provider>
  );
}

export function useSensorDataContext() {
  return useContext(SensorDataContext);
}