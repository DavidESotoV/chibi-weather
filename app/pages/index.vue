<script lang="ts" setup>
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

interface Theme {
  bg: string
  bgColor: string
  text: string
  blend: boolean
}

interface GeoResult {
  name: string
  latitude: number
  longitude: number
  country: string
  country_code: string
  admin1?: string
}

const city = ref('Lima')
const loading = ref(false)
const error = ref('')
const weather = ref<WeatherData | null>(null)

const theme = computed((): Theme => themes[weather.value?.condition ?? 'sunny'] ?? themes['sunny']!)
const sceneImage = computed(() => `/scenes/${weather.value?.condition || 'sunny'}.png`)

async function fetchWeather(result?: GeoResult) {
  loading.value = true
  error.value = ''
  try {
    const params = result
      ? `lat=${result.latitude}&lon=${result.longitude}&city=${encodeURIComponent(result.name)}&country=${encodeURIComponent(result.country)}`
      : `city=${encodeURIComponent(city.value)}`

    const data = await $fetch<WeatherData>(`/api/weather?${params}`)
    weather.value = data
  }
  catch {
    error.value = 'City not found. Try another name!'
  }
  finally {
    loading.value = false
  }
}

function onSelect(result: GeoResult) {
  fetchWeather(result)
}

const conditionEmoji = computed(() => {
  const map: Record<string, string> = {
    sunny: '☀️',
    cloudy: '☁️',
    rainy: '🌧️',
    snowy: '❄️',
    night: '🌙',
    windy: '💨',
  }
  return map[weather.value?.condition || 'sunny']
})

const themes: Record<string, Theme> = {
  sunny: {
    bg: 'from-[#87CEEB] via-[#98D8E8] to-[#90EE90]',
    bgColor: '#87CEEB',
    text: '#1a3a1a',
    blend: false,
  },
  cloudy: {
    bg: 'from-[#B0C4DE] via-[#A9B8C8] to-[#8FA8B8]',
    bgColor: '#B0C4DE',
    text: '#1a2a3a',
    blend: true,
  },
  rainy: {
    bg: 'from-[#4A6FA5] via-[#5A7FB5] to-[#3A5F95]',
    bgColor: '#4A6FA5',
    text: '#E8F4FD',
    blend: true,
  },
  snowy: {
    bg: 'from-[#E8F4FD] via-[#D6EAF8] to-[#C5D8F0]',
    bgColor: '#E8F4FD',
    text: '#2C3E50',
    blend: true,
  },
  night: {
    bg: 'from-[#1a1a2e] via-[#16213e] to-[#0f3460]',
    bgColor: '#1a1a2e',
    text: '#E8F4FD',
    blend: false,
  },
  windy: {
    bg: 'from-[#c8e6c9] via-[#b2dfdb] to-[#80cbc4]',
    bgColor: '#c8e6c9',
    text: '#1a3a2a',
    blend: false,
  },
}

onMounted(() => fetchWeather())
</script>

<template>
  <div
    :class="`bg-linear-to-b ${theme.bg}`"
    class="scene"
  >
    <!-- Particles -->
    <WeatherParticles
      v-if="weather"
      :condition="weather.condition"
    />

    <!-- Weather illustration -->
    <div
      :style="{
        backgroundImage: `url(${sceneImage})`,
        backgroundColor: theme.bgColor,
      }"
      class="scene-illustration"
    />

    <!-- UI overlay -->
    <div class="ui-overlay">
      <!-- Search -->
      <div class="search-area">
        <CitySearch
          :loading="loading"
          @select="onSelect"
        />
      </div>

      <!-- Error -->
      <div
        v-if="error"
        class="error-bubble"
      >
        {{ error }}
      </div>

      <!-- Weather info -->
      <div
        v-if="weather"
        class="weather-info"
      >
        <div class="city-block">
          <h1
            :style="{ color: theme.text }"
            class="city-name"
          >
            {{ weather.city }}, {{ weather.country }}
          </h1>
          <div class="condition-badge">
            <span>{{ conditionEmoji }}</span>
            <span>{{ weather.description }}</span>
          </div>
        </div>

        <div class="temp-block">
          <span
            :style="{ color: theme.text }"
            class="temp-number"
          >
            {{ weather.temperature }}°
          </span>
        </div>
      </div>
    </div>

    <!-- Bottom stats -->
    <div
      v-if="weather"
      class="bottom-stats"
    >
      <WeatherCard
        :value="`${weather.feelsLike}°`"
        icon="🌡️"
        label="Feels Like"
      />
      <WeatherCard
        :value="`${weather.humidity}%`"
        icon="💧"
        label="Humidity"
      />
      <WeatherCard
        :value="`${weather.windSpeed} km/h`"
        icon="💨"
        label="Wind"
      />
    </div>
  </div>
</template>

<style scoped>
.scene {
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  transition: all 1.2s ease;
  display: flex;
  flex-direction: column;
}

.scene-illustration {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center bottom;
  background-repeat: no-repeat;
  pointer-events: none;
}

.scene-img {
  width: 100%;
  height: auto;
  object-fit: cover;
  transition: opacity 0.8s ease;
}

.blend-multiply {
  mix-blend-mode: multiply;
}

.ui-overlay {
  position: relative;
  z-index: 10;
  max-width: 480px;
  margin: 0 auto;
  padding: 32px 24px 0;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
}

.search-area {
  width: 100%;
}

.error-bubble {
  background: rgba(255, 107, 107, 0.9);
  color: white;
  padding: 12px 24px;
  border-radius: 20px;
  font-family: 'Nunito', sans-serif;
  font-weight: 700;
  font-size: 14px;
}

.weather-info {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
  text-align: center;
}

.city-block {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 8px;
}

.city-name {
  font-family: 'Nunito', sans-serif;
  font-size: 26px;
  font-weight: 900;
  text-shadow: 0 2px 8px rgba(255,255,255,0.4);
  margin: 0;
}

.condition-badge {
  display: flex;
  align-items: center;
  gap: 6px;
  background: rgba(255,255,255,0.45);
  backdrop-filter: blur(8px);
  padding: 6px 16px;
  border-radius: 20px;
  font-family: 'Nunito', sans-serif;
  font-weight: 700;
  font-size: 14px;
  color: #333;
}

.temp-block {
  text-align: center;
}

.temp-number {
  font-family: 'Nunito', sans-serif;
  font-size: 100px;
  font-weight: 900;
  line-height: 1;
  text-shadow: 0 4px 20px rgba(0,0,0,0.1);
}

.bottom-stats {
  position: relative;
  z-index: 10;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  width: 100%;
  max-width: 400px;
  margin: auto auto 0;
  padding: 0 24px 32px;
}
</style>
