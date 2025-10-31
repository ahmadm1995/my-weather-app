// Mock cities and countries data for location selection

export const mockCities = [
  {
    id: 1,
    city: "Berlin",
    country: "Germany",
    coordinates: {
      lat: 52.5200,
      lon: 13.4050
    },
    timezone: "Europe/Berlin",
    region: "Europe",
    weather: {
      current: {
        temperature: 20,
        condition: "partly-cloudy",
        description: "Partly Cloudy",
        icon: "icon-partly-cloudy.webp"
      },
      details: [
        { id: 1, title: "Feels Like", value: "22°", unit: "°C" },
        { id: 2, title: "Humidity", value: "46%", unit: "%" },
        { id: 3, title: "Wind", value: "14 km/h", unit: "km/h", direction: "NW" },
        { id: 4, title: "Precipitation", value: "0 mm", unit: "mm" },
        { id: 5, title: "Visibility", value: "10 km", unit: "km" },
        { id: 6, title: "Pressure", value: "1013 mb", unit: "mb" },
        { id: 7, title: "UV Index", value: "5", unit: "Medium" },
        { id: 8, title: "Dew Point", value: "8°", unit: "°C" }
      ],
      dailyForecast: [
        { id: 1, day: "Mon", icon: "icon-partly-cloudy.webp", min: 15, max: 22, precipitationChance: 20 },
        { id: 2, day: "Tue", icon: "icon-overcast.webp", min: 14, max: 20, precipitationChance: 40 },
        { id: 3, day: "Wed", icon: "icon-rain.webp", min: 12, max: 18, precipitationChance: 70 },
        { id: 4, day: "Thu", icon: "icon-drizzle.webp", min: 13, max: 19, precipitationChance: 50 },
        { id: 5, day: "Fri", icon: "icon-partly-cloudy.webp", min: 14, max: 21, precipitationChance: 30 },
        { id: 6, day: "Sat", icon: "icon-sunny.webp", min: 16, max: 24, precipitationChance: 10 },
        { id: 7, day: "Sun", icon: "icon-sunny.webp", min: 17, max: 25, precipitationChance: 5 }
      ],
      hourlyForecast: [
        // Today's hourly forecast
        { id: 1, hour: "12 AM", day: "Today", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 15 },
        { id: 2, hour: "3 AM", day: "Today", temperature: 15, icon: "icon-overcast.webp", precipitationChance: 15 },
        { id: 3, hour: "6 AM", day: "Today", temperature: 15, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 4, hour: "9 AM", day: "Today", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 5, hour: "12 PM", day: "Today", temperature: 20, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 6, hour: "3 PM", day: "Today", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 7, hour: "6 PM", day: "Today", temperature: 20, icon: "icon-overcast.webp", precipitationChance: 25 },
        { id: 8, hour: "9 PM", day: "Today", temperature: 17, icon: "icon-overcast.webp", precipitationChance: 20 },
        // Monday
        { id: 9, hour: "12 AM", day: "Mon", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 15 },
        { id: 10, hour: "3 AM", day: "Mon", temperature: 15, icon: "icon-overcast.webp", precipitationChance: 15 },
        { id: 11, hour: "6 AM", day: "Mon", temperature: 15, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 12, hour: "9 AM", day: "Mon", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 13, hour: "12 PM", day: "Mon", temperature: 20, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 14, hour: "3 PM", day: "Mon", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 15, hour: "6 PM", day: "Mon", temperature: 20, icon: "icon-overcast.webp", precipitationChance: 25 },
        { id: 16, hour: "9 PM", day: "Mon", temperature: 17, icon: "icon-overcast.webp", precipitationChance: 20 },
        // Tuesday
        { id: 17, hour: "12 AM", day: "Tue", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 30 },
        { id: 18, hour: "3 AM", day: "Tue", temperature: 14, icon: "icon-overcast.webp", precipitationChance: 35 },
        { id: 19, hour: "6 AM", day: "Tue", temperature: 14, icon: "icon-drizzle.webp", precipitationChance: 40 },
        { id: 20, hour: "9 AM", day: "Tue", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 35 },
        { id: 21, hour: "12 PM", day: "Tue", temperature: 18, icon: "icon-overcast.webp", precipitationChance: 40 },
        { id: 22, hour: "3 PM", day: "Tue", temperature: 20, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 23, hour: "6 PM", day: "Tue", temperature: 18, icon: "icon-drizzle.webp", precipitationChance: 50 },
        { id: 24, hour: "9 PM", day: "Tue", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 40 },
        // Wednesday
        { id: 25, hour: "12 AM", day: "Wed", temperature: 15, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 26, hour: "3 AM", day: "Wed", temperature: 13, icon: "icon-rain.webp", precipitationChance: 65 },
        { id: 27, hour: "6 AM", day: "Wed", temperature: 12, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 28, hour: "9 AM", day: "Wed", temperature: 14, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 29, hour: "12 PM", day: "Wed", temperature: 16, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 30, hour: "3 PM", day: "Wed", temperature: 18, icon: "icon-rain.webp", precipitationChance: 65 },
        { id: 31, hour: "6 PM", day: "Wed", temperature: 16, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 32, hour: "9 PM", day: "Wed", temperature: 14, icon: "icon-drizzle.webp", precipitationChance: 55 },
        // Thursday
        { id: 33, hour: "12 AM", day: "Thu", temperature: 14, icon: "icon-drizzle.webp", precipitationChance: 45 },
        { id: 34, hour: "3 AM", day: "Thu", temperature: 13, icon: "icon-overcast.webp", precipitationChance: 40 },
        { id: 35, hour: "6 AM", day: "Thu", temperature: 13, icon: "icon-drizzle.webp", precipitationChance: 45 },
        { id: 36, hour: "9 AM", day: "Thu", temperature: 15, icon: "icon-drizzle.webp", precipitationChance: 50 },
        { id: 37, hour: "12 PM", day: "Thu", temperature: 17, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 38, hour: "3 PM", day: "Thu", temperature: 19, icon: "icon-drizzle.webp", precipitationChance: 50 },
        { id: 39, hour: "6 PM", day: "Thu", temperature: 17, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 40, hour: "9 PM", day: "Thu", temperature: 15, icon: "icon-overcast.webp", precipitationChance: 40 },
        // Friday
        { id: 41, hour: "12 AM", day: "Fri", temperature: 15, icon: "icon-overcast.webp", precipitationChance: 35 },
        { id: 42, hour: "3 AM", day: "Fri", temperature: 14, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 43, hour: "6 AM", day: "Fri", temperature: 14, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 44, hour: "9 AM", day: "Fri", temperature: 16, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 45, hour: "12 PM", day: "Fri", temperature: 19, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        { id: 46, hour: "3 PM", day: "Fri", temperature: 21, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 47, hour: "6 PM", day: "Fri", temperature: 19, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        { id: 48, hour: "9 PM", day: "Fri", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 25 },
        // Saturday
        { id: 49, hour: "12 AM", day: "Sat", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 50, hour: "3 AM", day: "Sat", temperature: 16, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 51, hour: "6 AM", day: "Sat", temperature: 16, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 52, hour: "9 AM", day: "Sat", temperature: 19, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 53, hour: "12 PM", day: "Sat", temperature: 22, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 54, hour: "3 PM", day: "Sat", temperature: 24, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 55, hour: "6 PM", day: "Sat", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 56, hour: "9 PM", day: "Sat", temperature: 19, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        // Sunday
        { id: 57, hour: "12 AM", day: "Sun", temperature: 18, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 58, hour: "3 AM", day: "Sun", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        { id: 59, hour: "6 AM", day: "Sun", temperature: 17, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 60, hour: "9 AM", day: "Sun", temperature: 20, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 61, hour: "12 PM", day: "Sun", temperature: 23, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 62, hour: "3 PM", day: "Sun", temperature: 25, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 63, hour: "6 PM", day: "Sun", temperature: 23, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 64, hour: "9 PM", day: "Sun", temperature: 20, icon: "icon-partly-cloudy.webp", precipitationChance: 5 }
      ]
    }
  },
  {
    id: 2,
    city: "Tokyo",
    country: "Japan",
    coordinates: {
      lat: 35.6762,
      lon: 139.6503
    },
    timezone: "Asia/Tokyo",
    region: "Asia",
    weather: {
      current: {
        temperature: 28,
        condition: "rain",
        description: "Light Rain",
        icon: "icon-rain.webp"
      },
      details: [
        { id: 1, title: "Feels Like", value: "32°", unit: "°C" },
        { id: 2, title: "Humidity", value: "75%", unit: "%" },
        { id: 3, title: "Wind", value: "18 km/h", unit: "km/h", direction: "SE" },
        { id: 4, title: "Precipitation", value: "5 mm", unit: "mm" },
        { id: 5, title: "Visibility", value: "7 km", unit: "km" },
        { id: 6, title: "Pressure", value: "1008 mb", unit: "mb" },
        { id: 7, title: "UV Index", value: "7", unit: "High" },
        { id: 8, title: "Dew Point", value: "23°", unit: "°C" }
      ],
      dailyForecast: [
        { id: 1, day: "Mon", icon: "icon-rain.webp", min: 24, max: 29, precipitationChance: 80 },
        { id: 2, day: "Tue", icon: "icon-storm.webp", min: 23, max: 28, precipitationChance: 90 },
        { id: 3, day: "Wed", icon: "icon-rain.webp", min: 22, max: 27, precipitationChance: 70 },
        { id: 4, day: "Thu", icon: "icon-overcast.webp", min: 23, max: 29, precipitationChance: 40 },
        { id: 5, day: "Fri", icon: "icon-partly-cloudy.webp", min: 24, max: 30, precipitationChance: 30 },
        { id: 6, day: "Sat", icon: "icon-sunny.webp", min: 25, max: 31, precipitationChance: 20 },
        { id: 7, day: "Sun", icon: "icon-sunny.webp", min: 25, max: 32, precipitationChance: 15 }
      ],
      hourlyForecast: [
        { id: 1, hour: "3 PM", day: "Today", temperature: 29, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 2, hour: "4 PM", day: "Today", temperature: 28, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 3, hour: "5 PM", day: "Today", temperature: 27, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 4, hour: "6 PM", day: "Today", temperature: 26, icon: "icon-rain.webp", precipitationChance: 85 },
        { id: 5, hour: "7 PM", day: "Today", temperature: 25, icon: "icon-storm.webp", precipitationChance: 90 },
        { id: 6, hour: "8 PM", day: "Today", temperature: 24, icon: "icon-storm.webp", precipitationChance: 90 },
        { id: 7, hour: "9 PM", day: "Today", temperature: 24, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 8, hour: "10 PM", day: "Today", temperature: 23, icon: "icon-drizzle.webp", precipitationChance: 60 }
      ]
    }
  },
  {
    id: 3,
    city: "Madrid",
    country: "Spain",
    coordinates: {
      lat: 40.4168,
      lon: -3.7038
    },
    timezone: "Europe/Madrid",
    region: "Europe",
    weather: {
      current: {
        temperature: 31,
        condition: "sunny",
        description: "Hot and Sunny",
        icon: "icon-sunny.webp"
      },
      details: [
        { id: 1, title: "Feels Like", value: "34°", unit: "°C" },
        { id: 2, title: "Humidity", value: "35%", unit: "%" },
        { id: 3, title: "Wind", value: "12 km/h", unit: "km/h", direction: "SW" },
        { id: 4, title: "Precipitation", value: "0 mm", unit: "mm" },
        { id: 5, title: "Visibility", value: "15 km", unit: "km" },
        { id: 6, title: "Pressure", value: "1018 mb", unit: "mb" },
        { id: 7, title: "UV Index", value: "9", unit: "Very High" },
        { id: 8, title: "Dew Point", value: "12°", unit: "°C" }
      ],
      dailyForecast: [
        { id: 1, day: "Mon", icon: "icon-sunny.webp", min: 22, max: 32, precipitationChance: 5 },
        { id: 2, day: "Tue", icon: "icon-sunny.webp", min: 24, max: 34, precipitationChance: 10 },
        { id: 3, day: "Wed", icon: "icon-partly-cloudy.webp", min: 23, max: 31, precipitationChance: 20 },
        { id: 4, day: "Thu", icon: "icon-storm.webp", min: 21, max: 28, precipitationChance: 75 },
        { id: 5, day: "Fri", icon: "icon-overcast.webp", min: 20, max: 26, precipitationChance: 45 },
        { id: 6, day: "Sat", icon: "icon-partly-cloudy.webp", min: 22, max: 29, precipitationChance: 25 },
        { id: 7, day: "Sun", icon: "icon-sunny.webp", min: 24, max: 33, precipitationChance: 5 }
      ],
      hourlyForecast: [
        // Today's hourly forecast
        { id: 1, hour: "12 AM", day: "Today", temperature: 24, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        { id: 2, hour: "3 AM", day: "Today", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 0 },
        { id: 3, hour: "6 AM", day: "Today", temperature: 23, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 4, hour: "9 AM", day: "Today", temperature: 27, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 5, hour: "12 PM", day: "Today", temperature: 30, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 6, hour: "3 PM", day: "Today", temperature: 31, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 7, hour: "6 PM", day: "Today", temperature: 29, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 8, hour: "9 PM", day: "Today", temperature: 26, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        // Monday
        { id: 9, hour: "12 AM", day: "Mon", temperature: 24, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        { id: 10, hour: "3 AM", day: "Mon", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 0 },
        { id: 11, hour: "6 AM", day: "Mon", temperature: 22, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 12, hour: "9 AM", day: "Mon", temperature: 26, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 13, hour: "12 PM", day: "Mon", temperature: 30, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 14, hour: "3 PM", day: "Mon", temperature: 32, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 15, hour: "6 PM", day: "Mon", temperature: 30, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 16, hour: "9 PM", day: "Mon", temperature: 27, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        // Tuesday
        { id: 17, hour: "12 AM", day: "Tue", temperature: 25, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 18, hour: "3 AM", day: "Tue", temperature: 24, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        { id: 19, hour: "6 AM", day: "Tue", temperature: 24, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 20, hour: "9 AM", day: "Tue", temperature: 28, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 21, hour: "12 PM", day: "Tue", temperature: 32, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 22, hour: "3 PM", day: "Tue", temperature: 34, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 23, hour: "6 PM", day: "Tue", temperature: 32, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 24, hour: "9 PM", day: "Tue", temperature: 28, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        // Wednesday
        { id: 25, hour: "12 AM", day: "Wed", temperature: 26, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 26, hour: "3 AM", day: "Wed", temperature: 23, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 27, hour: "6 AM", day: "Wed", temperature: 23, icon: "icon-overcast.webp", precipitationChance: 25 },
        { id: 28, hour: "9 AM", day: "Wed", temperature: 26, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 29, hour: "12 PM", day: "Wed", temperature: 29, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 30, hour: "3 PM", day: "Wed", temperature: 31, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 31, hour: "6 PM", day: "Wed", temperature: 29, icon: "icon-overcast.webp", precipitationChance: 25 },
        { id: 32, hour: "9 PM", day: "Wed", temperature: 26, icon: "icon-overcast.webp", precipitationChance: 20 },
        // Thursday
        { id: 33, hour: "12 AM", day: "Thu", temperature: 24, icon: "icon-overcast.webp", precipitationChance: 60 },
        { id: 34, hour: "3 AM", day: "Thu", temperature: 21, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 35, hour: "6 AM", day: "Thu", temperature: 21, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 36, hour: "9 AM", day: "Thu", temperature: 23, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 37, hour: "12 PM", day: "Thu", temperature: 25, icon: "icon-storm.webp", precipitationChance: 75 },
        { id: 38, hour: "3 PM", day: "Thu", temperature: 28, icon: "icon-storm.webp", precipitationChance: 70 },
        { id: 39, hour: "6 PM", day: "Thu", temperature: 26, icon: "icon-rain.webp", precipitationChance: 65 },
        { id: 40, hour: "9 PM", day: "Thu", temperature: 23, icon: "icon-drizzle.webp", precipitationChance: 55 },
        // Friday
        { id: 41, hour: "12 AM", day: "Fri", temperature: 22, icon: "icon-drizzle.webp", precipitationChance: 50 },
        { id: 42, hour: "3 AM", day: "Fri", temperature: 20, icon: "icon-overcast.webp", precipitationChance: 40 },
        { id: 43, hour: "6 AM", day: "Fri", temperature: 20, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 44, hour: "9 AM", day: "Fri", temperature: 22, icon: "icon-overcast.webp", precipitationChance: 50 },
        { id: 45, hour: "12 PM", day: "Fri", temperature: 24, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 46, hour: "3 PM", day: "Fri", temperature: 26, icon: "icon-overcast.webp", precipitationChance: 40 },
        { id: 47, hour: "6 PM", day: "Fri", temperature: 24, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 48, hour: "9 PM", day: "Fri", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        // Saturday
        { id: 49, hour: "12 AM", day: "Sat", temperature: 23, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 50, hour: "3 AM", day: "Sat", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 51, hour: "6 AM", day: "Sat", temperature: 22, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 52, hour: "9 AM", day: "Sat", temperature: 25, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 53, hour: "12 PM", day: "Sat", temperature: 27, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 54, hour: "3 PM", day: "Sat", temperature: 29, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 55, hour: "6 PM", day: "Sat", temperature: 27, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 56, hour: "9 PM", day: "Sat", temperature: 25, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        // Sunday
        { id: 57, hour: "12 AM", day: "Sun", temperature: 26, icon: "icon-partly-cloudy.webp", precipitationChance: 10 },
        { id: 58, hour: "3 AM", day: "Sun", temperature: 24, icon: "icon-partly-cloudy.webp", precipitationChance: 5 },
        { id: 59, hour: "6 AM", day: "Sun", temperature: 24, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 60, hour: "9 AM", day: "Sun", temperature: 27, icon: "icon-sunny.webp", precipitationChance: 0 },
        { id: 61, hour: "12 PM", day: "Sun", temperature: 31, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 62, hour: "3 PM", day: "Sun", temperature: 33, icon: "icon-sunny.webp", precipitationChance: 5 },
        { id: 63, hour: "6 PM", day: "Sun", temperature: 31, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 64, hour: "9 PM", day: "Sun", temperature: 28, icon: "icon-partly-cloudy.webp", precipitationChance: 5 }
      ]
    }
  },
  {
    id: 4,
    city: "Singapore",
    country: "Singapore",
    coordinates: {
      lat: 1.3521,
      lon: 103.8198
    },
    timezone: "Asia/Singapore",
    region: "Asia",
    weather: {
      current: {
        temperature: 32,
        condition: "storm",
        description: "Tropical Thunderstorms",
        icon: "icon-storm.webp"
      },
      details: [
        { id: 1, title: "Feels Like", value: "39°", unit: "°C" },
        { id: 2, title: "Humidity", value: "88%", unit: "%" },
        { id: 3, title: "Wind", value: "16 km/h", unit: "km/h", direction: "SW" },
        { id: 4, title: "Precipitation", value: "15 mm", unit: "mm" },
        { id: 5, title: "Visibility", value: "4 km", unit: "km" },
        { id: 6, title: "Pressure", value: "1004 mb", unit: "mb" },
        { id: 7, title: "UV Index", value: "6", unit: "High" },
        { id: 8, title: "Dew Point", value: "30°", unit: "°C" }
      ],
      dailyForecast: [
        { id: 1, day: "Mon", icon: "icon-storm.webp", min: 26, max: 33, precipitationChance: 85 },
        { id: 2, day: "Tue", icon: "icon-rain.webp", min: 27, max: 32, precipitationChance: 75 },
        { id: 3, day: "Wed", icon: "icon-storm.webp", min: 26, max: 31, precipitationChance: 90 },
        { id: 4, day: "Thu", icon: "icon-drizzle.webp", min: 27, max: 33, precipitationChance: 60 },
        { id: 5, day: "Fri", icon: "icon-partly-cloudy.webp", min: 28, max: 34, precipitationChance: 40 },
        { id: 6, day: "Sat", icon: "icon-rain.webp", min: 26, max: 32, precipitationChance: 70 },
        { id: 7, day: "Sun", icon: "icon-storm.webp", min: 25, max: 31, precipitationChance: 80 }
      ],
      hourlyForecast: [
        // Today's hourly forecast
        { id: 65, hour: "12 AM", day: "Today", temperature: 28, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 66, hour: "3 AM", day: "Today", temperature: 26, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 67, hour: "6 AM", day: "Today", temperature: 27, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 68, hour: "9 AM", day: "Today", temperature: 29, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 69, hour: "12 PM", day: "Today", temperature: 31, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 70, hour: "3 PM", day: "Today", temperature: 32, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 71, hour: "6 PM", day: "Today", temperature: 30, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 72, hour: "9 PM", day: "Today", temperature: 28, icon: "icon-drizzle.webp", precipitationChance: 65 },
        // Monday
        { id: 73, hour: "12 AM", day: "Mon", temperature: 27, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 74, hour: "3 AM", day: "Mon", temperature: 26, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 75, hour: "6 AM", day: "Mon", temperature: 26, icon: "icon-storm.webp", precipitationChance: 90 },
        { id: 76, hour: "9 AM", day: "Mon", temperature: 28, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 77, hour: "12 PM", day: "Mon", temperature: 31, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 78, hour: "3 PM", day: "Mon", temperature: 33, icon: "icon-storm.webp", precipitationChance: 75 },
        { id: 79, hour: "6 PM", day: "Mon", temperature: 31, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 80, hour: "9 PM", day: "Mon", temperature: 29, icon: "icon-drizzle.webp", precipitationChance: 60 },
        // Tuesday
        { id: 81, hour: "12 AM", day: "Tue", temperature: 28, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 82, hour: "3 AM", day: "Tue", temperature: 27, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 83, hour: "6 AM", day: "Tue", temperature: 27, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 84, hour: "9 AM", day: "Tue", temperature: 29, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 85, hour: "12 PM", day: "Tue", temperature: 31, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 86, hour: "3 PM", day: "Tue", temperature: 32, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 87, hour: "6 PM", day: "Tue", temperature: 30, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 88, hour: "9 PM", day: "Tue", temperature: 28, icon: "icon-overcast.webp", precipitationChance: 55 },
        // Wednesday
        { id: 89, hour: "12 AM", day: "Wed", temperature: 27, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 90, hour: "3 AM", day: "Wed", temperature: 26, icon: "icon-storm.webp", precipitationChance: 90 },
        { id: 91, hour: "6 AM", day: "Wed", temperature: 26, icon: "icon-storm.webp", precipitationChance: 95 },
        { id: 92, hour: "9 AM", day: "Wed", temperature: 28, icon: "icon-storm.webp", precipitationChance: 90 },
        { id: 93, hour: "12 PM", day: "Wed", temperature: 30, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 94, hour: "3 PM", day: "Wed", temperature: 31, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 95, hour: "6 PM", day: "Wed", temperature: 29, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 96, hour: "9 PM", day: "Wed", temperature: 27, icon: "icon-rain.webp", precipitationChance: 70 },
        // Thursday
        { id: 97, hour: "12 AM", day: "Thu", temperature: 28, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 98, hour: "3 AM", day: "Thu", temperature: 27, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 99, hour: "6 AM", day: "Thu", temperature: 27, icon: "icon-overcast.webp", precipitationChance: 60 },
        { id: 100, hour: "9 AM", day: "Thu", temperature: 30, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 101, hour: "12 PM", day: "Thu", temperature: 32, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 102, hour: "3 PM", day: "Thu", temperature: 33, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 103, hour: "6 PM", day: "Thu", temperature: 31, icon: "icon-overcast.webp", precipitationChance: 50 },
        { id: 104, hour: "9 PM", day: "Thu", temperature: 29, icon: "icon-overcast.webp", precipitationChance: 45 },
        // Friday
        { id: 105, hour: "12 AM", day: "Fri", temperature: 29, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 106, hour: "3 AM", day: "Fri", temperature: 28, icon: "icon-partly-cloudy.webp", precipitationChance: 40 },
        { id: 107, hour: "6 AM", day: "Fri", temperature: 28, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 108, hour: "9 AM", day: "Fri", temperature: 31, icon: "icon-partly-cloudy.webp", precipitationChance: 40 },
        { id: 109, hour: "12 PM", day: "Fri", temperature: 33, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 110, hour: "3 PM", day: "Fri", temperature: 34, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        { id: 111, hour: "6 PM", day: "Fri", temperature: 32, icon: "icon-overcast.webp", precipitationChance: 40 },
        { id: 112, hour: "9 PM", day: "Fri", temperature: 30, icon: "icon-overcast.webp", precipitationChance: 35 },
        // Saturday
        { id: 113, hour: "12 AM", day: "Sat", temperature: 28, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 114, hour: "3 AM", day: "Sat", temperature: 26, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 115, hour: "6 AM", day: "Sat", temperature: 26, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 116, hour: "9 AM", day: "Sat", temperature: 28, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 117, hour: "12 PM", day: "Sat", temperature: 30, icon: "icon-rain.webp", precipitationChance: 65 },
        { id: 118, hour: "3 PM", day: "Sat", temperature: 32, icon: "icon-rain.webp", precipitationChance: 60 },
        { id: 119, hour: "6 PM", day: "Sat", temperature: 30, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 120, hour: "9 PM", day: "Sat", temperature: 28, icon: "icon-drizzle.webp", precipitationChance: 50 },
        // Sunday
        { id: 121, hour: "12 AM", day: "Sun", temperature: 27, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 122, hour: "3 AM", day: "Sun", temperature: 25, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 123, hour: "6 AM", day: "Sun", temperature: 25, icon: "icon-storm.webp", precipitationChance: 85 },
        { id: 124, hour: "9 AM", day: "Sun", temperature: 27, icon: "icon-storm.webp", precipitationChance: 80 },
        { id: 125, hour: "12 PM", day: "Sun", temperature: 29, icon: "icon-storm.webp", precipitationChance: 75 },
        { id: 126, hour: "3 PM", day: "Sun", temperature: 31, icon: "icon-storm.webp", precipitationChance: 70 },
        { id: 127, hour: "6 PM", day: "Sun", temperature: 29, icon: "icon-rain.webp", precipitationChance: 65 },
        { id: 128, hour: "9 PM", day: "Sun", temperature: 27, icon: "icon-rain.webp", precipitationChance: 60 }
      ]
    }
  },
  {
    id: 5,
    city: "Vancouver",
    country: "Canada",
    coordinates: {
      lat: 49.2827,
      lon: -123.1207
    },
    timezone: "America/Vancouver",
    region: "North America",
    state: "British Columbia",
    weather: {
      current: {
        temperature: 12,
        condition: "drizzle",
        description: "Light Drizzle",
        icon: "icon-drizzle.webp"
      },
      details: [
        { id: 1, title: "Feels Like", value: "10°", unit: "°C" },
        { id: 2, title: "Humidity", value: "85%", unit: "%" },
        { id: 3, title: "Wind", value: "18 km/h", unit: "km/h", direction: "W" },
        { id: 4, title: "Precipitation", value: "3 mm", unit: "mm" },
        { id: 5, title: "Visibility", value: "6 km", unit: "km" },
        { id: 6, title: "Pressure", value: "1009 mb", unit: "mb" },
        { id: 7, title: "UV Index", value: "2", unit: "Low" },
        { id: 8, title: "Dew Point", value: "9°", unit: "°C" }
      ],
      dailyForecast: [
        { id: 1, day: "Mon", icon: "icon-overcast.webp", min: 8, max: 14, precipitationChance: 60 },
        { id: 2, day: "Tue", icon: "icon-rain.webp", min: 7, max: 13, precipitationChance: 80 },
        { id: 3, day: "Wed", icon: "icon-drizzle.webp", min: 9, max: 15, precipitationChance: 65 },
        { id: 4, day: "Thu", icon: "icon-partly-cloudy.webp", min: 11, max: 17, precipitationChance: 35 },
        { id: 5, day: "Fri", icon: "icon-sunny.webp", min: 12, max: 19, precipitationChance: 15 },
        { id: 6, day: "Sat", icon: "icon-overcast.webp", min: 10, max: 16, precipitationChance: 55 },
        { id: 7, day: "Sun", icon: "icon-drizzle.webp", min: 9, max: 14, precipitationChance: 70 }
      ],
      hourlyForecast: [
        // Today's hourly forecast
        { id: 129, hour: "12 AM", day: "Today", temperature: 10, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 130, hour: "3 AM", day: "Today", temperature: 9, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 131, hour: "6 AM", day: "Today", temperature: 9, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 132, hour: "9 AM", day: "Today", temperature: 11, icon: "icon-drizzle.webp", precipitationChance: 70 },
        { id: 133, hour: "12 PM", day: "Today", temperature: 12, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 134, hour: "3 PM", day: "Today", temperature: 12, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 135, hour: "6 PM", day: "Today", temperature: 11, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 136, hour: "9 PM", day: "Today", temperature: 10, icon: "icon-overcast.webp", precipitationChance: 50 },
        // Monday
        { id: 137, hour: "12 AM", day: "Mon", temperature: 9, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 138, hour: "3 AM", day: "Mon", temperature: 8, icon: "icon-overcast.webp", precipitationChance: 60 },
        { id: 139, hour: "6 AM", day: "Mon", temperature: 8, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 140, hour: "9 AM", day: "Mon", temperature: 10, icon: "icon-overcast.webp", precipitationChance: 60 },
        { id: 141, hour: "12 PM", day: "Mon", temperature: 12, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 142, hour: "3 PM", day: "Mon", temperature: 14, icon: "icon-overcast.webp", precipitationChance: 60 },
        { id: 143, hour: "6 PM", day: "Mon", temperature: 12, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 144, hour: "9 PM", day: "Mon", temperature: 10, icon: "icon-overcast.webp", precipitationChance: 60 },
        // Tuesday
        { id: 145, hour: "12 AM", day: "Tue", temperature: 9, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 146, hour: "3 AM", day: "Tue", temperature: 7, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 147, hour: "6 AM", day: "Tue", temperature: 7, icon: "icon-rain.webp", precipitationChance: 85 },
        { id: 148, hour: "9 AM", day: "Tue", temperature: 9, icon: "icon-rain.webp", precipitationChance: 80 },
        { id: 149, hour: "12 PM", day: "Tue", temperature: 11, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 150, hour: "3 PM", day: "Tue", temperature: 13, icon: "icon-rain.webp", precipitationChance: 70 },
        { id: 151, hour: "6 PM", day: "Tue", temperature: 11, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 152, hour: "9 PM", day: "Tue", temperature: 9, icon: "icon-drizzle.webp", precipitationChance: 60 },
        // Wednesday
        { id: 153, hour: "12 AM", day: "Wed", temperature: 10, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 154, hour: "3 AM", day: "Wed", temperature: 9, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 155, hour: "6 AM", day: "Wed", temperature: 9, icon: "icon-overcast.webp", precipitationChance: 65 },
        { id: 156, hour: "9 AM", day: "Wed", temperature: 11, icon: "icon-drizzle.webp", precipitationChance: 70 },
        { id: 157, hour: "12 PM", day: "Wed", temperature: 13, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 158, hour: "3 PM", day: "Wed", temperature: 15, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 159, hour: "6 PM", day: "Wed", temperature: 13, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 160, hour: "9 PM", day: "Wed", temperature: 11, icon: "icon-overcast.webp", precipitationChance: 50 },
        // Thursday
        { id: 161, hour: "12 AM", day: "Thu", temperature: 12, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 162, hour: "3 AM", day: "Thu", temperature: 11, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        { id: 163, hour: "6 AM", day: "Thu", temperature: 11, icon: "icon-partly-cloudy.webp", precipitationChance: 25 },
        { id: 164, hour: "9 AM", day: "Thu", temperature: 13, icon: "icon-partly-cloudy.webp", precipitationChance: 30 },
        { id: 165, hour: "12 PM", day: "Thu", temperature: 15, icon: "icon-partly-cloudy.webp", precipitationChance: 35 },
        { id: 166, hour: "3 PM", day: "Thu", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 40 },
        { id: 167, hour: "6 PM", day: "Thu", temperature: 15, icon: "icon-overcast.webp", precipitationChance: 35 },
        { id: 168, hour: "9 PM", day: "Thu", temperature: 13, icon: "icon-overcast.webp", precipitationChance: 30 },
        // Friday
        { id: 169, hour: "12 AM", day: "Fri", temperature: 13, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 170, hour: "3 AM", day: "Fri", temperature: 12, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        { id: 171, hour: "6 AM", day: "Fri", temperature: 12, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 172, hour: "9 AM", day: "Fri", temperature: 14, icon: "icon-sunny.webp", precipitationChance: 10 },
        { id: 173, hour: "12 PM", day: "Fri", temperature: 17, icon: "icon-sunny.webp", precipitationChance: 15 },
        { id: 174, hour: "3 PM", day: "Fri", temperature: 19, icon: "icon-sunny.webp", precipitationChance: 15 },
        { id: 175, hour: "6 PM", day: "Fri", temperature: 17, icon: "icon-partly-cloudy.webp", precipitationChance: 20 },
        { id: 176, hour: "9 PM", day: "Fri", temperature: 15, icon: "icon-partly-cloudy.webp", precipitationChance: 15 },
        // Saturday
        { id: 177, hour: "12 AM", day: "Sat", temperature: 12, icon: "icon-overcast.webp", precipitationChance: 45 },
        { id: 178, hour: "3 AM", day: "Sat", temperature: 10, icon: "icon-overcast.webp", precipitationChance: 50 },
        { id: 179, hour: "6 AM", day: "Sat", temperature: 10, icon: "icon-drizzle.webp", precipitationChance: 55 },
        { id: 180, hour: "9 AM", day: "Sat", temperature: 12, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 181, hour: "12 PM", day: "Sat", temperature: 14, icon: "icon-overcast.webp", precipitationChance: 50 },
        { id: 182, hour: "3 PM", day: "Sat", temperature: 16, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 183, hour: "6 PM", day: "Sat", temperature: 14, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 184, hour: "9 PM", day: "Sat", temperature: 12, icon: "icon-overcast.webp", precipitationChance: 55 },
        // Sunday
        { id: 185, hour: "12 AM", day: "Sun", temperature: 11, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 186, hour: "3 AM", day: "Sun", temperature: 9, icon: "icon-drizzle.webp", precipitationChance: 70 },
        { id: 187, hour: "6 AM", day: "Sun", temperature: 9, icon: "icon-rain.webp", precipitationChance: 75 },
        { id: 188, hour: "9 AM", day: "Sun", temperature: 11, icon: "icon-drizzle.webp", precipitationChance: 70 },
        { id: 189, hour: "12 PM", day: "Sun", temperature: 12, icon: "icon-drizzle.webp", precipitationChance: 65 },
        { id: 190, hour: "3 PM", day: "Sun", temperature: 14, icon: "icon-drizzle.webp", precipitationChance: 60 },
        { id: 191, hour: "6 PM", day: "Sun", temperature: 12, icon: "icon-overcast.webp", precipitationChance: 55 },
        { id: 192, hour: "9 PM", day: "Sun", temperature: 10, icon: "icon-overcast.webp", precipitationChance: 50 }
      ]
    }
  }
];

// Helper functions for working with cities data
export const getCityById = (id) => {
  return mockCities.find(city => city.id === id);
};

export const getCityByName = (cityName, countryName = null) => {
  return mockCities.find(city => {
    const cityMatch = city.city.toLowerCase() === cityName.toLowerCase();
    if (countryName) {
      const countryMatch = city.country.toLowerCase() === countryName.toLowerCase();
      return cityMatch && countryMatch;
    }
    return cityMatch;
  });
};

export const getCitiesByRegion = (region) => {
  return mockCities.filter(city =>
    city.region.toLowerCase() === region.toLowerCase()
  );
};

export const getCitiesByCountry = (country) => {
  return mockCities.filter(city =>
    city.country.toLowerCase() === country.toLowerCase()
  );
};

export const searchCities = (searchTerm) => {
  const term = searchTerm.toLowerCase();
  return mockCities.filter(city =>
    city.city.toLowerCase().includes(term) ||
    city.country.toLowerCase().includes(term)
  );
};

export const getRandomCity = () => {
  const randomIndex = Math.floor(Math.random() * mockCities.length);
  return mockCities[randomIndex];
};

// Get formatted display name for a city
export const getCityDisplayName = (city) => {
  if (city.state) {
    return `${city.city}, ${city.state}, ${city.country}`;
  }
  return `${city.city}, ${city.country}`;
};

// Get all unique countries
export const getUniqueCountries = () => {
  return [...new Set(mockCities.map(city => city.country))].sort();
};

// Get all unique regions
export const getUniqueRegions = () => {
  return [...new Set(mockCities.map(city => city.region))].sort();
};

// Get weather data for a specific city
export const getWeatherForCity = (cityId) => {
  const city = getCityById(cityId);
  if (!city) return null;

  return {
    location: {
      city: city.city,
      country: city.country,
      coordinates: city.coordinates
    },
    current: city.weather.current,
    details: city.weather.details,
    dailyForecast: city.weather.dailyForecast,
    hourlyForecast: city.weather.hourlyForecast
  };
};

// Get hourly forecast for a specific day
export const getHourlyForecastByDay = (cityId, day) => {
  const city = getCityById(cityId);
  if (!city) return [];

  return city.weather.hourlyForecast.filter(hour => hour.day === day);
};

// Default export with all cities and utilities
const citiesData = {
  cities: mockCities,
  utils: {
    getCityById,
    getCityByName,
    getCitiesByRegion,
    getCitiesByCountry,
    searchCities,
    getRandomCity,
    getCityDisplayName,
    getUniqueCountries,
    getUniqueRegions,
    getWeatherForCity,
    getHourlyForecastByDay
  }
};

export default citiesData;