using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using drippiApi.Models;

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
        public async Task<ActionResult<IEnumerable<SoilData>>> GetSoilData()
        {
            return await _context.SoilData.ToListAsync();
        }

        // GET: api/SoilData/5
        [HttpGet("{id}")]
        public async Task<ActionResult<SoilData>> GetSoilData(int id)
        {
            var soilData = await _context.SoilData.FindAsync(id);

            if (soilData == null)
            {
                return NotFound();
            }

            return soilData;
        }

        // PUT: api/SoilData/5
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
        [HttpPut("{id}")]
        public async Task<IActionResult> PutSoilData(int id, SoilData soilData)
        {
            if (id != soilData.SoilDataId)
            {
                return BadRequest();
            }

            _context.Entry(soilData).State = EntityState.Modified;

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
        // To protect from overposting attacks, see https://go.microsoft.com/fwlink/?linkid=2123754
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

        private bool SoilDataExists(int id)
        {
            return _context.SoilData.Any(e => e.SoilDataId == id);
        }
    }
}
