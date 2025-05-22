using System;
using System.IO.Ports;
using drippiApi.Models;
using drippiApi.Enums;


public class SerialReaderService : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;
    private SerialPort _serialPort;

    public SerialReaderService(IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
        _serialPort = new SerialPort("COM12", 9600); // Change COM12 to your Arduino port
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        _serialPort.Open();
        while (!stoppingToken.IsCancellationRequested)
        {
            try
            {
                // Read two lines: sensor1 and sensor2
                var line1 = _serialPort.ReadLine();
                var line2 = _serialPort.ReadLine();

                if (int.TryParse(line1.Trim(), out int sensor1Value) &&
                    int.TryParse(line2.Trim(), out int sensor2Value))
                {
                    using var scope = _scopeFactory.CreateScope();
                    var db = scope.ServiceProvider.GetRequiredService<DrippiDbContext>();

                    // Save both readings to DB
                    db.SoilData.Add(new SoilData
                    {
                        SensorId = 1,
                        Date = DateTime.UtcNow,
                        Value = sensor1Value,
                        SensorType = drippiApi.Enums.SensorType.Moisture
                    });
                    db.SoilData.Add(new SoilData
                    {
                        SensorId = 2,
                        Date = DateTime.UtcNow,
                        Value = sensor2Value,
                        SensorType = drippiApi.Enums.SensorType.Moisture
                    });
                    await db.SaveChangesAsync();
                }
            }
            catch
            {
                // Optionally log errors here
            }
            await Task.Delay(1000, stoppingToken); // Match Arduino delay
        }
        _serialPort.Close();
    }
}