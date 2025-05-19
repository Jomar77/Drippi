using Microsoft.EntityFrameworkCore;
using drippiApi.Models;
using System.Data.SqlTypes;

public class DrippiDbContext : DbContext
{
    public DrippiDbContext(DbContextOptions options) : base(options) { }
    public DbSet<Sensor> Sensors { get; set; }
    public DbSet<SoilData> SoilData { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<Sensor>().HasKey(s => s.SensorId);
        modelBuilder.Entity<SoilData>().HasKey(sd => sd.SoilDataId);

        modelBuilder.Entity<Sensor>()
            .HasMany(s => s.SoilData)
            .WithOne(sd => sd.Sensor)
            .HasForeignKey(sd => sd.SensorId);

        modelBuilder.Entity<Sensor>().HasData(
            new Sensor()
            {
                SensorId = 1,
                Name = "SoilMoisture-1",
            },
            new Sensor()
            {
                SensorId = 2,
                Name = "SoilMoisture-2",
            }
        );
    }
}