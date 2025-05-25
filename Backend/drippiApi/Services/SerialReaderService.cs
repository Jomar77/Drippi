using Microsoft.Extensions.Logging;
using System;
using System.IO.Ports;
using drippiApi.Models;
using drippiApi.Enums;

public class SerialReaderService : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;

    private SerialPort _serialPort;

    public SerialReaderService(
        IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
        _serialPort = new SerialPort("COM13", 9600);
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            _serialPort.Open();

            while (!stoppingToken.IsCancellationRequested)
            {
                var line1 = _serialPort.ReadLine();
                var line2 = _serialPort.ReadLine();

                if (int.TryParse(line1?.Trim(), out int sensor1Value) &&
                    int.TryParse(line2?.Trim(), out int sensor2Value))
                {
                    using var scope = _scopeFactory.CreateScope();
                    var db = scope.ServiceProvider.GetRequiredService<DrippiDbContext>();

                    db.SoilData.AddRange(
                        new SoilData
                        {
                            SensorId = 1,
                            Date = DateTime.UtcNow,
                            Value = sensor1Value,
                            SensorType = SensorType.Moisture
                        },
                        new SoilData
                        {
                            SensorId = 2,
                            Date = DateTime.UtcNow,
                            Value = sensor2Value,
                            SensorType = SensorType.Moisture
                        }
                    );

                    var savedCount = await db.SaveChangesAsync();
                }

                await Task.Delay(1000, stoppingToken);
            }
        }
        catch (Exception ex)
        {
            Console.WriteLine(ex);
        }
        finally
        {
            if (_serialPort.IsOpen)
            {
                _serialPort.Close();
            }
        }
    }
}