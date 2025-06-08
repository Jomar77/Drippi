using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using drippiApi.Services;

namespace drippiApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]

    public class PumpController : ControllerBase
    {
        private readonly SerialService _serialservice;
        public PumpController(SerialService serialservice)
        {
            _serialservice = serialservice;
        }

        [HttpPost, Route("waternow")]
        public ActionResult<bool> WaterNow()
        {
            _serialservice.SendWaterNowCommand();

            return true;
        }
    }
}