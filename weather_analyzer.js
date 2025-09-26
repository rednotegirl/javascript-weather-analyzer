#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

class WeatherAnalyzer {
  constructor(dataFile) {
    this.dataFile = dataFile;
    this.weatherData = [];
  }

  loadData() {
    if (fs.existsSync(this.dataFile)) {
      const data = fs.readFileSync(this.dataFile, 'utf-8');
      this.weatherData = JSON.parse(data);
    } else {
      this.initializeSampleData();
    }
  }

  initializeSampleData() {
    this.weatherData = [
      { date: '2024-01-01', temp: 22, humidity: 65, conditions: 'Sunny' },
      { date: '2024-01-02', temp: 18, humidity: 70, conditions: 'Cloudy' },
      { date: '2024-01-03', temp: 25, humidity: 55, conditions: 'Sunny' },
      { date: '2024-01-04', temp: 20, humidity: 80, conditions: 'Rainy' },
      { date: '2024-01-05', temp: 15, humidity: 75, conditions: 'Rainy' },
      { date: '2024-01-06', temp: 28, humidity: 50, conditions: 'Sunny' },
      { date: '2024-01-07', temp: 30, humidity: 45, conditions: 'Sunny' }
    ];
    this.saveData();
  }

  saveData() {
    fs.writeFileSync(this.dataFile, JSON.stringify(this.weatherData, null, 2));
  }

  addRecord(date, temp, humidity, conditions) {
    this.weatherData.push({ date, temp, humidity, conditions });
    this.saveData();
    console.log(`Added weather record for ${date}`);
  }

  getAverageTemperature() {
    if (this.weatherData.length === 0) return 0;
    const sum = this.weatherData.reduce((acc, day) => acc + day.temp, 0);
    return (sum / this.weatherData.length).toFixed(1);
  }

  getAverageHumidity() {
    if (this.weatherData.length === 0) return 0;
    const sum = this.weatherData.reduce((acc, day) => acc + day.humidity, 0);
    return (sum / this.weatherData.length).toFixed(1);
  }

  getHottestDay() {
    if (this.weatherData.length === 0) return null;
    return this.weatherData.reduce((max, day) =>
      day.temp > max.temp ? day : max
    );
  }

  getColdestDay() {
    if (this.weatherData.length === 0) return null;
    return this.weatherData.reduce((min, day) =>
      day.temp < min.temp ? day : min
    );
  }

  getWeatherSummary() {
    const conditions = {};
    this.weatherData.forEach(day => {
      conditions[day.conditions] = (conditions[day.conditions] || 0) + 1;
    });
    return conditions;
  }

  displayStats() {
    console.log('\n=== Weather Statistics ===');
    console.log(`Total days analyzed: ${this.weatherData.length}`);
    console.log(`Average Temperature: ${this.getAverageTemperature()}°C`);
    console.log(`Average Humidity: ${this.getAverageHumidity()}%`);

    const hottest = this.getHottestDay();
    if (hottest) {
      console.log(`Hottest Day: ${hottest.date} (${hottest.temp}°C)`);
    }

    const coldest = this.getColdestDay();
    if (coldest) {
      console.log(`Coldest Day: ${coldest.date} (${coldest.temp}°C)`);
    }

    console.log('\nWeather Conditions Summary:');
    const summary = this.getWeatherSummary();
    Object.entries(summary).forEach(([condition, count]) => {
      console.log(`  ${condition}: ${count} days`);
    });
  }

  listAllData() {
    console.log('\n=== Weather Data ===');
    this.weatherData.forEach(day => {
      console.log(`${day.date}: ${day.temp}°C, ${day.humidity}%, ${day.conditions}`);
    });
  }
}

function main() {
  const args = process.argv.slice(2);
  const analyzer = new WeatherAnalyzer('weather_data.json');
  analyzer.loadData();

  const command = args[0];

  switch(command) {
    case 'stats':
      analyzer.displayStats();
      break;

    case 'list':
      analyzer.listAllData();
      break;

    case 'add':
      if (args.length >= 5) {
        analyzer.addRecord(args[1], parseFloat(args[2]), parseFloat(args[3]), args[4]);
      } else {
        console.log('Usage: node weather_analyzer.js add [date] [temp] [humidity] [conditions]');
      }
      break;

    case 'init':
      analyzer.initializeSampleData();
      console.log('Sample data initialized');
      break;

    default:
      console.log('Weather Data Analyzer');
      console.log('Usage:');
      console.log('  node weather_analyzer.js stats     - Show statistics');
      console.log('  node weather_analyzer.js list      - List all data');
      console.log('  node weather_analyzer.js add [date] [temp] [humidity] [conditions]');
      console.log('  node weather_analyzer.js init      - Initialize with sample data');
  }
}

if (require.main === module) {
  main();
}