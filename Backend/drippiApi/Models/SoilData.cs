using System;

namespace drippiApi.Models;
using drippiApi.Enums;

public class SoilData
{
    public int SoilDataId { get; set; }
    public DateTime Date { get; set; }
    public double Value { get; set; }
    public SensorType SensorType { get; set; }
    public int SensorId { get; set; }
    public Sensor? Sensor { get; set; }
}