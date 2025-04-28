import { useState, useEffect } from "react";
import { convertToMoisturePercentage, determineWateringStatus } from '../utils/sensorUtils';

export default function useSensorData() {
  const [currentReading, setCurrentReading] = useState({
    soilMoisture1: 0,
    soilMoisture2: 0,
    wateringStatus1: "Unknown",
    wateringStatus2: "Unknown",
    temperature: 22
  });
  const [sensorData, setSensorData] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      fetch("http://localhost:3001/api/moisture")
        .then((response) => {
          if (!response.ok) throw new Error('Network response was not ok');
          return response.json();
        })
        .then((data) => {
          // Process data and update state
          const rawMoisture1 = parseInt(data.moisture1 || data.moisture, 10) || 0;
          const rawMoisture2 = parseInt(data.moisture2 || data.temperature, 10) || 0;
          const simulatedTemp = Math.round((22 + Math.random() * 3) * 10) / 10;
          
          const moisture1Value = convertToMoisturePercentage(rawMoisture1);
          const moisture2Value = convertToMoisturePercentage(rawMoisture2);
          
          // Update readings
          setCurrentReading(prevState => ({
            ...prevState,
            soilMoisture1: moisture1Value,
            wateringStatus1: determineWateringStatus(moisture1Value),
            soilMoisture2: moisture2Value,
            wateringStatus2: determineWateringStatus(moisture2Value),
            temperature: simulatedTemp
          }));
          
          // Update history
          setSensorData(prevData => {
            const newData = [...prevData, {
              time: new Date().toLocaleTimeString(),
              soilMoisture1: moisture1Value,
              soilMoisture2: moisture2Value,
              temperature: simulatedTemp
            }];
            return newData.slice(-20);
          });
        })
        .catch((err) => console.error("Error fetching sensor data:", err));
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return { currentReading, sensorData };
}