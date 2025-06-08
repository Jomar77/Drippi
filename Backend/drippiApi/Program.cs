using Microsoft.EntityFrameworkCore;
using drippiApi.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container.
// Learn more about configuring OpenAPI at https://aka.ms/aspnet/openapi
builder.Services.AddOpenApi();
builder.Services.AddDbContext<DrippiDbContext>(options => options.UseSqlServer(builder.Configuration.GetConnectionString("DrippiDbContext")));
builder.Services.AddControllers();

//CODE EXPLAINATION BELOW :>

//So this create only one instance and get shared throughout
builder.Services.AddSingleton<SerialService>();
//requires the serialservice to be ran in the background service.
//instead of creating another service, we grab the service we created earlier.
builder.Services.AddHostedService(provider => provider.GetRequiredService<SerialService>());

//with this, I can create a read + write while avoiding conflicts in between in requests.
//wasn't mentioned in the video because short of time.

//why not use addscope, if both uses dependecy injection?
//we know serial ports can only be opened by one instance at a time.
//we know this because we can't upload to arduino while running serial monitor.
//addscope creates new instance of serialservice every request
//but we need a shared state to do read + write
//cause we can't have reading on another instance and writing on another.



builder.Services.AddCors();



var app = builder.Build();



// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();
app.UseCors(options =>
{
    options.WithOrigins("http://localhost:5173")
              .AllowAnyHeader()
              .AllowAnyMethod();
});
app.MapControllers();
app.Run();