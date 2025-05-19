using System;

namespace drippiApi.Models;
using drippiApi.Enums;

public class SoilData
{
    public int SoilDataId { get; set; }
    public DateTime date { get; set; }
    public double value { get; set; }
    public SensorType sensorType { get; set; }

    public int sensorId { get; set; }
}