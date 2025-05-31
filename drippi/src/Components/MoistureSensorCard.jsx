import React from "react";
import { Leaf } from "lucide-react";
import { determineWateringStatus, getStatusColor } from "../utils/sensor";
import { useSensorDataContext } from "../Context/SensorDataContext";

export default function MoistureSensorCard({ sensorNumber }) {
  const { sensorData } = useSensorDataContext();
  console.log(sensorData[sensorData.length - 1]);

  const latest = sensorData && sensorData.length > 0 ? sensorData[sensorData.length - 1] : {};
  const value = sensorNumber === 1 ? latest.soilMoisture1 : latest.soilMoisture2;
  var status = determineWateringStatus(value);


  return (
    <div className="card bg-base-100 shadow-xl">
      <div className="card-body items-center text-center">
        <div className="card-title flex items-center">
          {/* Used Leaf icon from lucide-react: https://lucide.dev/icons/leaf */}
          <Leaf className="mr-2" />
          Soil Moisture Sensor {sensorNumber}
        </div>
        <div className={`text-4xl font-bold ${sensorNumber === 1 ? 'text-secondary' : 'text-accent'}`}>
          {value}%
        </div>
        <div className={`badge ${getStatusColor(status)} gap-2 mt-2`}>
          {status}
        </div>
      </div>
    </div>
  );
}