using System;
using drippiApi.Enums;

namespace drippiApi.DTOs;

public class SoilDataDTO
{
    public int SoilDataId { get; set; }      // Add this if you want to expose the ID
    public DateTime Date { get; set; }
    public double Value { get; set; }
    public SensorType SensorType { get; set; }
    public int SensorId { get; set; }        // Add this to link to a sensor
}