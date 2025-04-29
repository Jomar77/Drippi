const express = require('express');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const cors = require('cors');

const app = express();
app.use(cors({ origin: '*' })); 
const port = new SerialPort({
  path: '/dev/ttyACM0', 
  baudRate: 9600
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

let sensorData = {
  moisture: 0,
  temperature: 0
};

let lineCount = 0;

parser.on('data', (data) => {
  if (lineCount % 2 === 0) {
    sensorData.moisture = parseInt(data.trim(), 10);
  } else {
    sensorData.temperature = parseInt(data.trim(), 10);
  }
  lineCount++;
  console.log(`Raw sensor data: ${data.trim()}`);
});

app.get('/api/moisture', (req, res) => {
  console.log('API request received from:', req.ip);
  res.json(sensorData);
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok', time: new Date().toISOString() });
});

const SERVER_PORT = 3001;
app.listen(SERVER_PORT, '0.0.0.0', () => { // Listen on all network interfaces
  console.log(`Server running on port ${SERVER_PORT}`);
});
