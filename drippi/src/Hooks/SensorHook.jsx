import { useEffect, useState } from "react";
import { getCurrentSoildData } from "../Services/SoilDataServices";
import { convertToMoisturePercentage } from "../utils/sensor";

function transformSoilData(rawData) {
  const grouped = {};
  rawData.forEach(item => {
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

export default function useSensorData() {
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    let isMounted = true;
    async function fetchData() {
      try {
        const data = await getCurrentSoildData(20);
        if (isMounted) setSensorData(transformSoilData(data));
      } catch (e) {
        if (isMounted) setSensorData([]);
      }
    }
    fetchData();
    const interval = setInterval(fetchData, 3000);
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return { sensorData };
}