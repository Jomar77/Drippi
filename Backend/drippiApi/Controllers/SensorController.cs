using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using drippiApi.Models;
using drippiApi.DTOs;

namespace drippiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SensorController : ControllerBase
    {
        private readonly DrippiDbContext _context;

        public SensorController(DrippiDbContext context)
        {
            _context = context;
        }

        // GET: api/Sensor
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SensorDTO>>> GetSensors()
        {
            var sensors = await _context.Sensors.ToListAsync();
            var dtoList = sensors.Select(s => new SensorDTO
            {
                SensorId = s.SensorId,
                Name = s.Name
            }).ToList();

            return dtoList;
        }

        // GET: api/Sensor/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SensorDTO>> GetSensor(int id)
        {
            var sensor = await _context.Sensors.FindAsync(id);

            if (sensor == null)
            {
                return NotFound();
            }

            var dto = new SensorDTO
            {
                SensorId = sensor.SensorId,
                Name = sensor.Name
            };

            return dto;
        }

        // PUT: api/Sensor/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSensor(int id, SensorDTO sensorDto)
        {
            if (id != sensorDto.SensorId)
            {
                return BadRequest();
            }

            var sensor = await _context.Sensors.FindAsync(id);
            if (sensor == null)
            {
                return NotFound();
            }

            sensor.Name = sensorDto.Name;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SensorExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return NoContent();
        }

        // POST: api/Sensor
        [HttpPost]
        public async Task<ActionResult<SensorDTO>> PostSensor(SensorDTO sensorDto)
        {
            var sensor = new Sensor
            {
                Name = sensorDto.Name
            };

            _context.Sensors.Add(sensor);
            await _context.SaveChangesAsync();

            sensorDto.SensorId = sensor.SensorId;

            return CreatedAtAction("GetSensor", new { id = sensor.SensorId }, sensorDto);
        }

        // DELETE: api/Sensor/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSensor(int id)
        {
            var sensor = await _context.Sensors.FindAsync(id);
            if (sensor == null)
            {
                return NotFound();
            }

            _context.Sensors.Remove(sensor);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        private bool SensorExists(int id)
        {
            return _context.Sensors.Any(e => e.SensorId == id);
        }
    }
}
