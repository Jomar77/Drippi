using System.IO.Ports;
using drippiApi.Models;
using drippiApi.Enums;
namespace drippiApi.Services;

public class SerialService : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;

    private SerialPort _serialPort;

    public SerialService(
        IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
        _serialPort = new SerialPort("COM13", 9600);
    }

     public void SendWaterNowCommand()
    {
        if ( _serialPort.IsOpen)
        {
            _serialPort.WriteLine("water-now");
        }
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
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

        if (_serialPort.IsOpen)
        {
            _serialPort.Close();
        }
    }

}