import React from "react";
import { ThermometerSun } from "lucide-react";

export default function TemperatureCard({ temperature }) {
  return (
    <div className="card bg-base-100 shadow-xl col-span-1 md:col-span-2">
      <div className="card-body items-center text-center">
        <div className="card-title flex items-center">
          {/* Used ThermometerSun icon from lucide-react: https://lucide.dev/icons/thermometer-sun */}
          <ThermometerSun className="mr-2" />
          Temperature
        </div>
        <div className="text-4xl font-bold text-error">
          {temperature}°C
        </div>
        <div className="text-sm text-gray-500">Simulated room temperature</div>
      </div>
    </div>
  );
}