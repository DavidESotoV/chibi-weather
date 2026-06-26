interface GeoResult {
  name: string
  latitude: number
  longitude: number
  country: string
  admin1?: string
}

interface GeoResponse {
  results: GeoResult[]
}

interface OpenMeteoResponse {
  current: {
    temperature_2m: number
    relative_humidity_2m: number
    apparent_temperature: number
    weather_code: number
    wind_speed_10m: number
    is_day: number
  }
}

interface WeatherData {
  city: string
  country: string
  temperature: number
  feelsLike: number
  humidity: number
  windSpeed: number
  weatherCode: number
  isDay: number
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'night' | 'windy'
  description: string
}

function getCondition(code: number, isDay: number): { condition: WeatherData['condition'], description: string } {
  if (!isDay) return { condition: 'night', description: 'Clear Night' }
  if (code === 0) return { condition: 'sunny', description: 'Clear Sky' }
  if (code <= 2) return { condition: 'sunny', description: 'Partly Cloudy' }
  if (code <= 48) return { condition: 'cloudy', description: 'Cloudy' }
  if (code <= 67) return { condition: 'rainy', description: 'Rainy' }
  if (code <= 77) return { condition: 'snowy', description: 'Snowy' }
  if (code <= 82) return { condition: 'rainy', description: 'Rain Showers' }
  if (code <= 86) return { condition: 'snowy', description: 'Snow Showers' }
  if (code >= 95) return { condition: 'rainy', description: 'Thunderstorm' }
  return { condition: 'cloudy', description: 'Overcast' }
}

export default defineEventHandler(async (event): Promise<WeatherData> => {
  const query = getQuery(event)

  let latitude: number
  let longitude: number
  let cityName: string
  let country: string

  if (query.lat && query.lon) {
    latitude = Number(query.lat)
    longitude = Number(query.lon)
    cityName = query.city as string
    country = query.country as string
  }
  else {
    const cityQuery = (query.city as string) || 'Lima'
    const geo = await $fetch<GeoResponse>(
      `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityQuery)}&count=1&language=en&format=json`,
    )

    const result = geo.results?.[0]
    if (!result) {
      throw createError({ statusCode: 404, message: 'City not found' })
    }

    latitude = result.latitude
    longitude = result.longitude
    cityName = result.name
    country = result.country
  }

  const weather = await $fetch<OpenMeteoResponse>(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,is_day&wind_speed_unit=kmh`,
  )

  const current = weather.current
  const { condition, description } = getCondition(current.weather_code, current.is_day)

  return {
    city: cityName,
    country,
    temperature: Math.round(current.temperature_2m),
    feelsLike: Math.round(current.apparent_temperature),
    humidity: current.relative_humidity_2m,
    windSpeed: Math.round(current.wind_speed_10m),
    weatherCode: current.weather_code,
    isDay: current.is_day,
    condition,
    description,
  }
})
