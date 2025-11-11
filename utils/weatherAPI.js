const BASE_GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1';
const BASE_WEATHER_URL = 'https://api.open-meteo.com/v1';

/**
 * Convert city name to coordinates
 */
 async function getCoordinates(cityName){
    try {
        const url = `${BASE_GEOCODING_URL}/search?name=${encodeURIComponent(cityName)}&count=1&language=en&format=json`
        const response = await fetch(url);
        if(!response.ok){
            throw new Error('Failed to fetch coordinates')
        }

        const data = await response.json()
        if(!data.results || data.results.length === 0){
            throw new Error(`City "${cityName}" not found`)
        }

        const location = data.results[0]
        return {
            lat: location.latitude,
            lon: location.longitude,
            name: location.name,
            country: location.country,
            state: location.admin1 || ''
        }
    } catch (error) {
        console.error('Geocoding error: ', error)
        throw error
    }
 }

/**
 * Get weather data for coordinates
 */
 async function getWeatherByCoords(lat, lon){
    try {
        const params = new URLSearchParams({
            latitude: lat,
            longitude: lon,
            current_weather: true,
            temperature_unit: 'celsius',
            windspeed_unit: 'mph',
            precipitation_unit: 'inch',
            timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
            hourly: 'temperature_2m,precipitation_probability,precipitation,weathercode,wind_speed_10m,relative_humidity_2m',
            daily: 'weathercode,temperature_2m_max,temperature_2m_min,sunrise,sunset,precipitation_sum,precipitation_probability_max,wind_speed_10m_max',
            forecast_days: 7
        })

        const url = `${BASE_WEATHER_URL}/forecast?${params}`
        const response = await fetch(url);
        if(!response.ok){
            throw new Error('Failed to fetch weather data')
        }

        return await response.json()
    } catch (error){
        console.error('Weather fetch error :', error)
        throw error;
    }
 }

 /**
 * Main function to get weather by city name
 */
 export async function getWeatherByCity(cityName){
    try {
        //Step 1: Get the coordinates
        const coordinates = await getCoordinates(cityName)

        //Step 2: Get weather
        const weatherData = await getWeatherByCoords(coordinates.lat, coordinates.lon)

        return {
            location: coordinates,
            current: weatherData.current_weather,
            hourly: {
                time: weatherData.hourly.time,
                temperature: weatherData.hourly.temperature_2m,
                precipitation_probability: weatherData.hourly.precipitation_probability,
                precipitation: weatherData.hourly.precipitation,
                weathercode: weatherData.hourly.weathercode,
                windspeed: weatherData.hourly.wind_speed_10m,
                humidity: weatherData.hourly.relative_humidity_2m
            },
            daily: {
                time: weatherData.daily.time,
                weathercode: weatherData.daily.weathercode,
                temperature_max: weatherData.daily.temperature_2m_max,
                temperature_min: weatherData.daily.temperature_2m_min,
                sunrise: weatherData.daily.sunrise,
                sunset: weatherData.daily.sunset,
                precipitation_sum: weatherData.daily.precipitation_sum,
                precipitation_probability: weatherData.daily.precipitation_probability_max,
                windspeed_max: weatherData.daily.wind_speed_10m_max
            }
        }
    } catch (error){
        console.error('Error getting weather: ', error)
        throw error

    }
 }