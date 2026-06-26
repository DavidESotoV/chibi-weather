interface GeoResult {
  name: string
  latitude: number
  longitude: number
  country: string
  country_code: string
  admin1?: string
}

interface GeoResponse {
  results: GeoResult[]
}

export default defineEventHandler(async (event): Promise<GeoResult[]> => {
  const query = getQuery(event)
  const city = query.city as string

  if (!city?.trim()) return []

  const geo = await $fetch<GeoResponse>(
    `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(city)}&count=5&language=en&format=json`,
  )

  return geo.results ?? []
})
