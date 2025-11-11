export const celsiusToFahrenheit = (celsius) => {
  return Math.round((celsius * 9/5) + 32);
};

export const formatTemperature = (celsius, unit) => {
  if (unit === 'Fahrenheit (°F)') {
    return `${celsiusToFahrenheit(celsius)}°F`;
  }
  return `${celsius}°C`;
};

export const formatTemperatureValue = (celsius, unit) => {
  if (unit === 'Fahrenheit (°F)') {
    return celsiusToFahrenheit(celsius);
  }
  return celsius;
};

export const getTemperatureUnit = (unit) => {
  return unit === 'Fahrenheit (°F)' ? '°F' : '°C';
};