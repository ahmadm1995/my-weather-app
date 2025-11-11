import { formatTemperatureValue, getTemperatureUnit } from './temperatureConverter';

export const convertWindSpeed = (kmh, unit) => {
  if (unit === 'mph') {
    return Math.round(kmh * 0.621371);
  }
  return kmh;
};

export const convertPrecipitation = (mm, unit) => {
  if (unit === 'Inches (in)') {
    return (mm * 0.0393701).toFixed(2);
  }
  return mm;
};

export const formatWeatherDetail = (detail, units) => {
  switch(detail.id) {
    case 1: // Feels Like
      return `${formatTemperatureValue(parseInt(detail.value), units.temperature)}${getTemperatureUnit(units.temperature)}`;
    case 2: // Humidity
      return detail.value; // No conversion needed
    case 3: // Wind
      const windValue = parseInt(detail.value.split(' ')[0]);
      const windSpeed = convertWindSpeed(windValue, units.windSpeed);
      return `${windSpeed} ${units.windSpeed}`;
    case 4: // Precipitation
      const precipValue = parseFloat(detail.value.split(' ')[0]);
      const precipAmount = convertPrecipitation(precipValue, units.precipitation);
      const precipUnit = units.precipitation === 'Inches (in)' ? 'in' : 'mm';
      return `${precipAmount} ${precipUnit}`;
    case 8: // Dew Point
      return `${formatTemperatureValue(parseInt(detail.value), units.temperature)}${getTemperatureUnit(units.temperature)}`;
    default:
      return detail.value;
  }
};