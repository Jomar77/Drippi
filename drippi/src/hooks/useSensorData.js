import { useState, useEffect } from "react";
import { convertToMoisturePercentage, determineWateringStatus } from '../utils/sensorUtils';

export default function useSensorData() {
  // Add connection state
  const [connectionStatus, setConnectionStatus] = useState("connecting");
  const [currentReading, setCurrentReading] = useState({
    soilMoisture1: 0,
    soilMoisture2: 0,
    wateringStatus1: "Unknown",
    wateringStatus2: "Unknown",
    temperature: 22,
    lastUpdated: null
  });
  const [sensorData, setSensorData] = useState([]);
  
  // Replace with your Raspberry Pi's IP address
  const RASPBERRY_PI_URL = "http://192.168.1.100:3001"; // Change this to your Pi's IP

  useEffect(() => {
    const fetchData = async () => {
      try {
        setConnectionStatus("connecting");
        const response = await fetch(`${RASPBERRY_PI_URL}/api/moisture`);
        
        if (!response.ok) throw new Error('Network response was not ok');
        
        const data = await response.json();
        console.log("Raw data from Raspberry Pi:", data);
        
        // Process data and update state
        const rawMoisture1 = parseInt(data.moisture1 || data.moisture, 10) || 0;
        const rawMoisture2 = parseInt(data.moisture2 || data.temperature, 10) || 0;
        const simulatedTemp = Math.round((22 + Math.random() * 3) * 10) / 10;
        
        const moisture1Value = convertToMoisturePercentage(rawMoisture1);
        const moisture2Value = convertToMoisturePercentage(rawMoisture2);
        
        const timestamp = new Date();
        
        // Update readings
        setCurrentReading(prevState => ({
          ...prevState,
          soilMoisture1: moisture1Value,
          wateringStatus1: determineWateringStatus(moisture1Value),
          soilMoisture2: moisture2Value,
          wateringStatus2: determineWateringStatus(moisture2Value),
          temperature: simulatedTemp,
          lastUpdated: timestamp
        }));
        
        // Update history
        setSensorData(prevData => {
          const newData = [...prevData, {
            time: timestamp.toLocaleTimeString(),
            soilMoisture1: moisture1Value,
            soilMoisture2: moisture2Value,
            temperature: simulatedTemp
          }];
          return newData.slice(-20);
        });
        
        setConnectionStatus("connected");
      } catch (err) {
        console.error("Error fetching sensor data:", err);
        setConnectionStatus("disconnected");
      }
    };

    fetchData(); // Initial fetch
    const interval = setInterval(fetchData, 3000);
    return () => clearInterval(interval);
  }, []);

  return { currentReading, sensorData, connectionStatus };
}