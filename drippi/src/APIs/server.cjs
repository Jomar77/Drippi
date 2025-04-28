const express = require('express');
const cors = require('cors');
const { SerialPort, ReadlineParser } = require('serialport');

const app = express();
app.use(cors());

const portName = 'COM5'; 
const baudRate = 9600;   

const arduinoPort = new SerialPort({
  path: portName,
  baudRate: baudRate,
});

const parser = arduinoPort.pipe(new ReadlineParser({ delimiter: '\n' }));

let latestData = "No data";

parser.on('data', (data) => {
  latestData = data.trim();
  console.log('Received from Arduino:', latestData);
  
  // If your Arduino sends "moisture,temperature" format
  // Uncomment this code:
  /*
  const parts = latestData.split(',');
  if (parts.length > 1) {
    latestData = {
      moisture: parts[0],
      temperature: parts[1]
    };
  }
  */
});

app.get('/api/moisture', (req, res) => {
  // If latestData is an object, send it directly
  if (typeof latestData === 'object') {
    res.json(latestData);
  } else {
    // Otherwise, just send the moisture value
    res.json({ moisture: latestData });
  }
});

const serverPort = 3001;
app.listen(serverPort, () => {
  console.log(`Server listening on http://localhost:${serverPort}`);
});
