using System;

namespace drippiApi.Models;

public class Sensor
{
    public int SensorId { get; set; }
    public required string Name { get; set; }

    public List<SoilData> SoilData { get; set; } = new List<SoilData>();

}