import { useEffect, useState } from "react";
import { getAllSoilData } from "../Services/SoilDataServices";
import { convertToMoisturePercentage } from "../utils/sensor";

function transformSoilData(rawData) {
  // Group by timestamp (date), and assign sensor values
  const grouped = {};
  rawData.forEach(item => {
    const time = new Date(item.date).toLocaleTimeString(); // or use item.date for more precision
    if (!grouped[time]) grouped[time] = { time };
    if (item.sensorId === 1) {
      grouped[time].soilMoisture1 = convertToMoisturePercentage(item.value);
    }
    if (item.sensorId === 2) {
      grouped[time].soilMoisture2 = convertToMoisturePercentage(item.value);
    }
    // If you have temperature, add it here
    // grouped[time].temperature = ...;
  });
  // Return as array sorted by time
  return Object.values(grouped).sort((a, b) => a.time.localeCompare(b.time));
}

export default function useLiveSoilData() {
  const [data, setData] = useState([]);

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const result = await getAllSoilData();
        if (isMounted) setData(transformSoilData(result));
      } catch (err) {}
    };
    fetchData();
    const interval = setInterval(fetchData, 3000); // 3 seconds
    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  return data;
}