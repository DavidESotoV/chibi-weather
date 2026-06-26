<script lang="ts" setup>
interface Props {
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'night' | 'windy'
}

defineProps<Props>()

const rainDrops = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 2,
  duration: 0.6 + Math.random() * 0.4,
  height: 10 + Math.random() * 20,
  opacity: 0.4 + Math.random() * 0.4,
}))

const snowFlakes = Array.from({ length: 30 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  delay: Math.random() * 5,
  duration: 3 + Math.random() * 4,
  size: 4 + Math.random() * 8,
  opacity: 0.5 + Math.random() * 0.5,
}))

const stars = Array.from({ length: 40 }, (_, i) => ({
  id: i,
  left: Math.random() * 100,
  top: Math.random() * 60,
  delay: Math.random() * 3,
  size: 1 + Math.random() * 3,
}))
</script>

<template>
  <div class="particles-container">
    <!-- Rain -->
    <template v-if="condition === 'rainy'">
      <div
        v-for="drop in rainDrops"
        :key="drop.id"
        :style="{
          left: `${drop.left}%`,
          animationDelay: `${drop.delay}s`,
          animationDuration: `${drop.duration}s`,
          height: `${drop.height}px`,
          opacity: drop.opacity,
          zIndex: 10,
        }"
        class="rain-drop"
      />
    </template>

    <!-- Snow -->
    <template v-if="condition === 'snowy'">
      <div
        v-for="flake in snowFlakes"
        :key="flake.id"
        :style="{
          left: `${flake.left}%`,
          animationDelay: `${flake.delay}s`,
          animationDuration: `${flake.duration}s`,
          width: `${flake.size}px`,
          height: `${flake.size}px`,
          opacity: flake.opacity,
          zIndex: 10,
        }"
        class="snow-flake"
      />
    </template>

    <!-- Stars for night -->
    <template v-if="condition === 'night'">
      <div
        v-for="star in stars"
        :key="star.id"
        :style="{
          left: `${star.left}%`,
          top: `${star.top}%`,
          animationDelay: `${star.delay}s`,
          width: `${star.size}px`,
          height: `${star.size}px`,
          zIndex: 10,
        }"
        class="star"
      />
    </template>

    <!-- Sun rays for sunny -->
    <div
      v-if="condition === 'sunny'"
      class="sun-container"
    >
      <div class="sun-rays" />
      <div class="sun-core" />
    </div>

    <!-- Clouds -->
    <template v-if="condition === 'cloudy' || condition === 'rainy'">
      <div class="cloud cloud-1">
        ☁️
      </div>
      <div class="cloud cloud-2">
        ☁️
      </div>
      <div class="cloud cloud-3">
        ⛅
      </div>
    </template>
  </div>
</template>

<style scoped>
.particles-container {
  position: absolute;
  inset: 0;
  pointer-events: none;
  overflow: hidden;
  z-index: 10;
}

.sun-container {
  position: absolute;
  top: 40px;
  right: 60px;
  z-index: 10;
}

.sun-core {
  width: 70px;
  height: 70px;
  border-radius: 50%;
  background: radial-gradient(circle, #FFE066, #FFB347);
  animation: sun-pulse 4s ease-in-out infinite;
  z-index: 10;
}

.sun-rays {
  position: absolute;
  inset: -20px;
  border-radius: 50%;
  background: repeating-conic-gradient(
      rgba(255, 220, 0, 0.3) 0deg,
      transparent 10deg,
      transparent 20deg
  );
  animation: sun-rays 10s linear infinite;
  z-index: 10;
}

.cloud {
  position: absolute;
  font-size: 48px;
}

.cloud-1 {
  top: 30px;
  left: 10%;
  animation: float-cloud 6s ease-in-out infinite;
}

.cloud-2 {
  top: 60px;
  right: 15%;
  animation: float-cloud 8s ease-in-out infinite reverse;
  font-size: 36px;
}

.cloud-3 {
  top: 20px;
  left: 40%;
  animation: float-cloud 7s ease-in-out infinite;
  font-size: 40px;
}

.star {
  position: absolute;
  border-radius: 50%;
  background: white;
  animation: sparkle 2s ease-in-out infinite;
}
</style>
