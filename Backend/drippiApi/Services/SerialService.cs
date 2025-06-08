using System.IO.Ports;
using drippiApi.Models;
using drippiApi.Enums;
using Microsoft.Extensions.Logging;

namespace drippiApi.Services;
//backgroundservice cause we're requesting all the time
public class SerialService : BackgroundService
{
    private readonly IServiceScopeFactory _scopeFactory;

    private SerialPort _serialPort;
    private bool _pauseReading = false;
    //scopefactory and not directly put into dbcontext because dbcontext is scoped 
    //dependcy injection from scope to singleton will give error
    //"Cannot consume scoped service from singleton"

    public SerialService(
        IServiceScopeFactory scopeFactory)
    {
        _scopeFactory = scopeFactory;
        _serialPort = new SerialPort("COM13", 9600);
    }

    public void SendWaterNowCommand()
    {
        _pauseReading = true;
        Task.Delay(300).Wait();

        if (_serialPort.IsOpen)
        {
            _serialPort.DiscardInBuffer();
            _serialPort.WriteLine("water-now");
        }

        Task.Delay(1000).Wait();
        _pauseReading = false;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        try
        {
            _serialPort.Open();
        }
        catch (Exception ex)
        {
            return;
        }
        //keep running if not closed

        while (!stoppingToken.IsCancellationRequested)
        {
            if (_pauseReading)
            {
                await Task.Delay(100, stoppingToken);
                continue;
            }

            var line1 = _serialPort.ReadLine();
            var line2 = _serialPort.ReadLine();

            //gets the twoliner info from embed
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