# JavaScript Weather Analyzer

A simple Node.js script for analyzing weather data patterns.

## Features
- Store and analyze weather data (temperature, humidity, conditions)
- Calculate average temperature and humidity
- Find hottest and coldest days
- Weather conditions summary
- Persistent JSON storage

## Usage

```bash
# Initialize with sample data
node weather_analyzer.js init

# Show statistics
node weather_analyzer.js stats

# List all weather data
node weather_analyzer.js list

# Add new weather record
node weather_analyzer.js add "2024-01-08" 26 60 "Partly Cloudy"
```

## Data Format
Weather data is stored in `weather_data.json`:
```json
{
  "date": "2024-01-01",
  "temp": 22,
  "humidity": 65,
  "conditions": "Sunny"
}
```

## Requirements
- Node.js 12+

## Installation
```bash
git clone https://github.com/rednotegirl/javascript-weather-analyzer.git
cd javascript-weather-analyzer
node weather_analyzer.js init
node weather_analyzer.js stats
```