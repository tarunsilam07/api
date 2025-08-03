const express = require('express');
const axios = require('axios');
const app = express();
const PORT = 3700;

app.use(express.urlencoded({ extended: false }));
app.use(express.json());

app.listen(PORT, () => {
  console.log(`🚀 Server started at port: ${PORT}`);
  startSensorSimulation(); 
});


const API_URL = 'http://44.207.212.117:3000/api/data';

let currentValues = {
  temperature: 25.0,
  pH: 7.2,
  oxygen: 7.5,
  conductivity: 300,
  nitrate: 10
};

function smoothVariation(value, min, max, step = 0.3) {
  const change = (Math.random() * step * 2) - step;
  let newValue = value + change;
  newValue = Math.max(min, Math.min(max, newValue));
  return parseFloat(newValue.toFixed(2));
}

function generateSensorData() {
  currentValues.temperature = smoothVariation(currentValues.temperature, 22, 28);
  currentValues.pH = smoothVariation(currentValues.pH, 6.8, 8.2);
  currentValues.oxygen = smoothVariation(currentValues.oxygen, 6, 9);
  currentValues.conductivity = smoothVariation(currentValues.conductivity, 250, 400, 5);
  currentValues.nitrate = smoothVariation(currentValues.nitrate, 5, 15, 1);

  return {
    temperature: currentValues.temperature,
    pH: currentValues.pH,
    oxygen: currentValues.oxygen,
    conductivity: currentValues.conductivity,
    nitrate: currentValues.nitrate
  };
}

async function sendSensorData() {
  const data = generateSensorData();
  try {
    const response = await axios.get(API_URL, { params: data });
    console.log(`✅ Sent: ${JSON.stringify(data)} | Status: ${response.status}`);
  } catch (error) {
    console.error('❌ Error sending data:', error.message);
  }
}

function startSensorSimulation() {
  console.log('📡 Starting sensor data simulation every 4 minutes...');
  sendSensorData(); 
  setInterval(sendSensorData, 240000);
}
