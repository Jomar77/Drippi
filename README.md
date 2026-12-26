# Drippi

A soil moisture monitor for plants. A microcontroller with two moisture sensors sends readings over USB serial, a .NET API stores them, and a React dashboard shows them.

## How it fits together

| Folder | What it is |
|---|---|
| `Backend/drippiApi/` | ASP.NET Core (.NET 9) Web API with Entity Framework Core and SQL Server LocalDB. A background service reads two lines per reading from serial port `COM13` at 9600 baud (one value per sensor) and saves them. |
| `drippi/` | React 19 + Vite + Tailwind + daisyUI dashboard with a card per moisture sensor and a chart of recent readings (Recharts). `TemperatureCard.jsx` is an empty placeholder. |

The dashboard turns a raw sensor value into a percentage using two calibration points in `drippi/src/utils/sensor.js` (550 in dry air, 200 in water), then labels it Dry (under 20%), Watering, or Moist (80% and up).

## API

All under `http://localhost:5228/api`:

- `SoilData`: `GET` all readings, `GET latest/{count}`, `GET/PUT/DELETE {id}`, `POST`.
- `SoilData/water-now`: `POST` sends a water command to the board over serial.
- `Sensor`: `GET`, `GET/PUT/DELETE {id}`, `POST`.

## Run it locally

Needs Windows (LocalDB and the `COM13` port are hard-coded), the .NET 9 SDK, Node, and the board plugged in.

```bash
cd Backend/drippiApi
dotnet ef database update      # creates drippiDatabase in LocalDB
dotnet run                     # http://localhost:5228
```

```bash
cd drippi
npm install
npm run dev                    # http://localhost:5173 (the only origin the API allows)
```

Change the port name in `Backend/drippiApi/Services/SerialService.cs` and the connection string in `appsettings.json` if yours differ.
