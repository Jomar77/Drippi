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
    public class SoilDataController : ControllerBase
    {
        private readonly DrippiDbContext _context;

        public SoilDataController(DrippiDbContext context)
        {
            _context = context;
        }

        // GET: api/SoilData
        [HttpGet]
        public async Task<ActionResult<IEnumerable<SoilDataDTO>>> GetSoilData()
        {
            var soilDataList = await _context.SoilData.ToListAsync();
            var dtoList = soilDataList.Select(sd => new SoilDataDTO
            {
                SoilDataId = sd.SoilDataId,
                Date = sd.Date,
                Value = sd.Value,
                SensorType = sd.SensorType,
                SensorId = sd.SensorId
            }).ToList();

            return dtoList;
        }

        // GET: api/SoilData/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SoilDataDTO>> GetSoilData(int id)
        {
            var sd = await _context.SoilData.FindAsync(id);

            if (sd == null)
            {
                return NotFound();
            }

            var dto = new SoilDataDTO
            {
                SoilDataId = sd.SoilDataId,
                Date = sd.Date,
                Value = sd.Value,
                SensorType = sd.SensorType,
                SensorId = sd.SensorId
            };

            return dto;
        }

        // GET: api/SoilData/latest/100
        [HttpGet("latest/{count}")]
        public async Task<ActionResult<IEnumerable<SoilDataDTO>>> GetLatestSoilData(int count)
        {
            var soilDataList = await _context.SoilData
                .OrderByDescending(sd => sd.Date)
                .Take(count)
                .ToListAsync();

            var dtoList = soilDataList.Select(sd => new SoilDataDTO
            {
                SoilDataId = sd.SoilDataId,
                Date = sd.Date,
                Value = sd.Value,
                SensorType = sd.SensorType,
                SensorId = sd.SensorId
            }).ToList();

            return dtoList;
        }

        // PUT: api/SoilData/5
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSoilData(int id, SoilDataDTO soilDataDto)
        {
            if (id != soilDataDto.SoilDataId)
            {
                return BadRequest();
            }

            var soilData = await _context.SoilData.FindAsync(id);
            if (soilData == null)
            {
                return NotFound();
            }

            soilData.Date = soilDataDto.Date;
            soilData.Value = soilDataDto.Value;
            soilData.SensorType = soilDataDto.SensorType;
            soilData.SensorId = soilDataDto.SensorId;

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
        public async Task<ActionResult<SoilDataDTO>> PostSoilData(SoilDataDTO soilDataDto)
        {
            var soilData = new SoilData
            {
                Date = soilDataDto.Date,
                Value = soilDataDto.Value,
                SensorType = soilDataDto.SensorType,
                SensorId = soilDataDto.SensorId
            };

            _context.SoilData.Add(soilData);
            await _context.SaveChangesAsync();

            soilDataDto.SoilDataId = soilData.SoilDataId;

            return CreatedAtAction("GetSoilData", new { id = soilData.SoilDataId }, soilDataDto);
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

        private bool SoilDataExists(int id)
        {
            return _context.SoilData.Any(e => e.SoilDataId == id);
        }
    }
}
