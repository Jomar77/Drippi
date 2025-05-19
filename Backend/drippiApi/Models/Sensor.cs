using System;

namespace drippiApi.Models;

public class Sensor
{
    public int sensorId { get; set; }
    public string name { get; set; }

    public List<SoilData> soilData { get; set; } 

}
