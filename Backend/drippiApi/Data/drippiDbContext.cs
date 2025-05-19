using Microsoft.EntityFrameworkCore;
using drippiApi.Models;

public class ApplicationDbContext : DbContext
{
    public ApplicationDbContext(DbContextOptions options) : base(options) { }
    public DbSet<Sensor> Sensors { get; set; }
    public DbSet<SoilData> SoilData { get; set; }

    public 

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Sensor>().HasData(
            new Sensor()
            {
                sensorId = 1,
                name = "SoilMoisture-1",
            },
            new Sensor()
            {
                sensorId = 2,
                name = "SoilMoisture-2"
            }
        );

    }
}