const DRY_VALUE = 550;  // got this from manually testing the sensor
const WET_VALUE = 250;

export function determineWateringStatus(moisturePercentage) {
  if (moisturePercentage < 20) return "Dry";
  if (moisturePercentage < 80 && moisturePercentage > 20) return "Watering";
  return "Moist";
}

export function convertToMoisturePercentage(rawValue) {
  console.log("Raw Value:", rawValue);
  const constrainedValue = Math.max(WET_VALUE, Math.min(DRY_VALUE, rawValue));
  const moisturePercentage = Math.round(
    ((DRY_VALUE - constrainedValue) / (DRY_VALUE - WET_VALUE)) * 100
  );
  console.log("Moisture Percentage:", moisturePercentage);
  return Math.max(0, Math.min(100, moisturePercentage));
}

export function getStatusColor(status) {
  switch (status) {
    case "Watering": return "badge-primary";
    case "Dry": return "badge-error";
    case "Moist": return "badge-success";
    default: return "badge-neutral";
  }
  
}