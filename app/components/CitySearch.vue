<script lang="ts" setup>
interface GeoResult {
  name: string
  latitude: number
  longitude: number
  country: string
  country_code: string
  admin1?: string
}

interface Props {
  loading: boolean
}

defineProps<Props>()

const emit = defineEmits<{
  select: [result: GeoResult]
}>()

const query = ref('')
const results = ref<GeoResult[]>([])
const searching = ref(false)
const showDropdown = ref(false)

let debounceTimer: ReturnType<typeof setTimeout>

async function onInput() {
  clearTimeout(debounceTimer)
  if (query.value.length < 2) {
    results.value = []
    showDropdown.value = false
    return
  }

  debounceTimer = setTimeout(async () => {
    searching.value = true
    try {
      const data = await $fetch<GeoResult[]>(`/api/geocoding?city=${encodeURIComponent(query.value)}`)
      results.value = data
      showDropdown.value = data.length > 0
    }
    finally {
      searching.value = false
    }
  }, 400)
}

function select(result: GeoResult) {
  query.value = `${result.name}, ${result.country}`
  showDropdown.value = false
  results.value = []
  emit('select', result)
}

function onKeydown(e: KeyboardEvent) {
  if (e.key === 'Escape') showDropdown.value = false
}

function getFlag(countryCode: string) {
  return countryCode
    .toUpperCase()
    .split('')
    .map(c => String.fromCodePoint(c.charCodeAt(0) + 127397))
    .join('')
}
</script>

<template>
  <div class="search-wrapper">
    <div
      :class="{ open: showDropdown }"
      class="search-box"
    >
      <span class="search-icon">{{ searching ? '⏳' : '🔍' }}</span>
      <input
        v-model="query"
        class="search-input"
        placeholder="Search city..."
        type="text"
        @blur="() => setTimeout(() => showDropdown = false, 200)"
        @input="onInput"
        @keydown="onKeydown"
      >
      <div
        v-if="loading"
        class="loading-dot"
      />
    </div>

    <!-- Dropdown -->
    <div
      v-if="showDropdown && results.length"
      class="dropdown"
    >
      <button
        v-for="(result, i) in results"
        :key="i"
        class="dropdown-item"
        @mousedown.prevent="select(result)"
      >
        <span class="flag">{{ getFlag(result.country_code) }}</span>
        <span class="city-name">{{ result.name }}</span>
        <span class="region">{{ result.admin1 ? `${result.admin1}, ` : '' }}{{ result.country }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.search-wrapper {
  display: flex;
  flex-direction: column;
  align-items: center;
  position: relative;
  width: 100%;
}

.search-box {
  display: flex;
  align-items: center;
  background: rgba(255, 255, 255, 0.4);
  backdrop-filter: blur(8px);
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-radius: 50px;
  padding: 8px 16px;
  gap: 8px;
  width: 100%;
  max-width: 400px;
  transition: border-color 0.2s, border-radius 0.2s;
}

.search-box.open {
  border-radius: 20px 20px 0 0;
  border-bottom-color: rgba(255,255,255,0.2);
}

.search-box:focus-within {
  border-color: rgba(255, 255, 255, 0.9);
}

.search-icon {
  font-size: 16px;
}

.search-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: 'Nunito', sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #333;
}

.search-input::placeholder {
  color: #888;
}

.loading-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  background: #FF6B6B;
  animation: pulse 1s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% { opacity: 1; transform: scale(1); }
  50% { opacity: 0.5; transform: scale(0.8); }
}

.dropdown {
  position: absolute;
  top: 100%;
  left: 50%;
  transform: translateX(-50%);
  width: 100%;
  max-width: 400px;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(12px);
  border: 2px solid rgba(255, 255, 255, 0.6);
  border-top: none;
  border-radius: 0 0 20px 20px;
  overflow: hidden;
  z-index: 100;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 10px;
  width: 100%;
  padding: 10px 16px;
  background: transparent;
  border: none;
  cursor: pointer;
  text-align: left;
  transition: background 0.15s;
  font-family: 'Nunito', sans-serif;
}

.dropdown-item:hover {
  background: rgba(255, 107, 107, 0.1);
}

.flag {
  font-size: 18px;
}

.city-name {
  font-size: 14px;
  font-weight: 700;
  color: #333;
}

.region {
  font-size: 12px;
  color: #888;
  margin-left: auto;
}
</style>
