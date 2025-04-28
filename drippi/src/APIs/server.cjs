const express = require('express');
const { SerialPort } = require('serialport');
const { ReadlineParser } = require('@serialport/parser-readline');
const cors = require('cors');

const app = express();
app.use(cors());

// Change COM port and baud rate to match your Arduino setup
const port = new SerialPort({
  path: 'COM5', // Change to your Arduino's port
  baudRate: 9600
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\r\n' }));

let sensorData = {
  moisture: 0,
  temperature: 0
};

let lineCount = 0;

parser.on('data', (data) => {
  // Each alternate line contains different sensor data
  if (lineCount % 2 === 0) {
    sensorData.moisture = parseInt(data.trim(), 10);
  } else {
    sensorData.temperature = parseInt(data.trim(), 10);
  }
  lineCount++;
  console.log(`Raw sensor data: ${data.trim()}`);
});

app.get('/api/moisture', (req, res) => {
  console.log('API request received. Sending:', sensorData);
  res.json(sensorData);
});

const SERVER_PORT = 3001;
app.listen(SERVER_PORT, () => {
  console.log(`Server running on port ${SERVER_PORT}`);
});
