using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using drippiApi.Models;
using drippiApi.Services;

namespace drippiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class SoilDataController : ControllerBase
    {
        private readonly DrippiDbContext _context;
        private readonly SerialService _serialservice;
        

        public SoilDataController(DrippiDbContext context, SerialService serialService)
        {
            _context = context;
            _serialservice = serialService;
        }

        // GET: api/SoilData
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SoilData>>> GetSoilData()
        {
            return await _context.SoilData.ToListAsync();
        }

        // GET: api/SoilData/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SoilData>> GetSoilData(int id)
        {
            var sd = await _context.SoilData.FindAsync(id);

            if (sd == null)
            {
                return NotFound();
            }

            return sd;
        }

        // GET: api/SoilData/latest/100
        [HttpGet("latest/{count}")]
        public async Task<ActionResult<List<SoilData>>> GetLatestSoilData(int count)
        {
            var soilDataList = await _context.SoilData
                .OrderByDescending(sd => sd.Date)
                .Take(count)
                .ToListAsync();

            return soilDataList;
        }

        // PUT: api/SoilData/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSoilData(int id, SoilData soilData)
        {
            if (id != soilData.SoilDataId)
            {
                return BadRequest();
            }

            var existing = await _context.SoilData.FindAsync(id);

            if (existing == null)
            {
                return NotFound();
            }

            existing.Date = soilData.Date;
            existing.Value = soilData.Value;
            existing.SensorType = soilData.SensorType;
            existing.SensorId = soilData.SensorId;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!SoilDataExists(id))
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

        // POST: api/SoilData
        [HttpPost]
        public async Task<ActionResult<SoilData>> PostSoilData(SoilData soilData)
        {
            _context.SoilData.Add(soilData);
            await _context.SaveChangesAsync();

            return CreatedAtAction("GetSoilData", new { id = soilData.SoilDataId }, soilData);
        }

        // DELETE: api/SoilData/5
        [HttpDelete("{id}")]
        public async Task<IActionResult> DeleteSoilData(int id)
        {
            var soilData = await _context.SoilData.FindAsync(id);

            if (soilData == null)
            {
                return NotFound();
            }

            _context.SoilData.Remove(soilData);
            await _context.SaveChangesAsync();

            return NoContent();
        }

        // POST: api/SoilData/water-now
        [HttpPost("water-now")]
        public ActionResult<bool> WaterNow([FromBody] string command)
        {
            _serialService.SendWaterNowCommand();

            return true;
        }

        private bool SoilDataExists(int id)
        {
            return _context.SoilData.Any(e => e.SoilDataId == id);
        }
    }
}