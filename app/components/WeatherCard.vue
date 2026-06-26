<script lang="ts" setup>
interface Props {
  label: string
  value: string
  icon: string
}

defineProps<Props>()
</script>

<template>
  <div class="weather-card">
    <span class="card-icon">{{ icon }}</span>
    <span class="card-value">{{ value }}</span>
    <span class="card-label">{{ label }}</span>
  </div>
</template>

<style scoped>
.weather-card {
  background: rgba(255, 255, 255, 0.3);
  backdrop-filter: blur(8px);
  border: 2px solid rgba(255, 255, 255, 0.5);
  border-radius: 20px;
  padding: 16px 12px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 4px;
  transition: transform 0.2s ease;
}

.weather-card:hover {
  transform: translateY(-4px);
}

.card-icon {
  font-size: 28px;
}

.card-value {
  font-family: 'Nunito', sans-serif;
  font-size: 18px;
  font-weight: 800;
  color: #333;
}

.card-label {
  font-size: 11px;
  font-weight: 600;
  color: #555;
  text-transform: uppercase;
  letter-spacing: 0.05em;
}
</style>
