<script lang="ts" setup>
interface Props {
  condition: 'sunny' | 'cloudy' | 'rainy' | 'snowy' | 'night' | 'windy'
  isDay: boolean
}

defineProps<Props>()
</script>

<template>
  <div class="chibi-wrapper">
    <!-- Sunny: sunglasses -->
    <svg
      v-if="condition === 'sunny'"
      class="chibi"
      viewBox="0 0 120 180"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Body -->
      <ellipse
        cx="60"
        cy="130"
        fill="#FFD93D"
        rx="28"
        ry="35"
      />
      <!-- Shirt stripes -->
      <ellipse
        cx="60"
        cy="132"
        fill="#FF6B6B"
        rx="26"
        ry="33"
      />
      <rect
        fill="#FF6B6B"
        height="8"
        rx="2"
        width="52"
        x="34"
        y="115"
      />
      <rect
        fill="#FFD93D"
        height="6"
        rx="2"
        width="52"
        x="34"
        y="125"
      />
      <rect
        fill="#FF6B6B"
        height="6"
        rx="2"
        width="52"
        x="34"
        y="133"
      />
      <!-- Head -->
      <ellipse
        cx="60"
        cy="75"
        fill="#FFDAB9"
        rx="32"
        ry="34"
      />
      <!-- Hair -->
      <ellipse
        cx="60"
        cy="50"
        fill="#8B4513"
        rx="32"
        ry="18"
      />
      <ellipse
        cx="35"
        cy="65"
        fill="#8B4513"
        rx="10"
        ry="14"
      />
      <ellipse
        cx="85"
        cy="65"
        fill="#8B4513"
        rx="10"
        ry="14"
      />
      <!-- Eyes -->
      <ellipse
        cx="48"
        cy="75"
        fill="#222"
        rx="8"
        ry="8"
      />
      <ellipse
        cx="72"
        cy="75"
        fill="#222"
        rx="8"
        ry="8"
      />
      <!-- Sunglasses -->
      <rect
        fill="#FF6B6B"
        height="12"
        opacity="0.85"
        rx="6"
        width="18"
        x="38"
        y="69"
      />
      <rect
        fill="#FF6B6B"
        height="12"
        opacity="0.85"
        rx="6"
        width="18"
        x="62"
        y="69"
      />
      <line
        stroke="#333"
        stroke-width="2"
        x1="56"
        x2="62"
        y1="75"
        y2="75"
      />
      <line
        stroke="#333"
        stroke-width="2"
        x1="38"
        x2="32"
        y1="75"
        y2="73"
      />
      <line
        stroke="#333"
        stroke-width="2"
        x1="80"
        x2="86"
        y1="75"
        y2="73"
      />
      <!-- Smile -->
      <path
        d="M 50 88 Q 60 96 70 88"
        fill="none"
        stroke="#CC6633"
        stroke-linecap="round"
        stroke-width="2.5"
      />
      <!-- Arms -->
      <ellipse
        cx="28"
        cy="120"
        fill="#FFDAB9"
        rx="9"
        ry="18"
        transform="rotate(-15 28 120)"
      />
      <ellipse
        cx="92"
        cy="120"
        fill="#FFDAB9"
        rx="9"
        ry="18"
        transform="rotate(15 92 120)"
      />
      <!-- Legs -->
      <ellipse
        cx="48"
        cy="162"
        fill="#4ECDC4"
        rx="10"
        ry="16"
      />
      <ellipse
        cx="72"
        cy="162"
        fill="#4ECDC4"
        rx="10"
        ry="16"
      />
      <!-- Shoes -->
      <ellipse
        cx="47"
        cy="174"
        fill="#8B4513"
        rx="12"
        ry="7"
      />
      <ellipse
        cx="73"
        cy="174"
        fill="#8B4513"
        rx="12"
        ry="7"
      />
    </svg>

    <!-- Rainy: umbrella -->
    <svg
      v-else-if="condition === 'rainy'"
      class="chibi"
      viewBox="0 0 140 200"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Umbrella -->
      <path
        d="M 20 70 Q 70 20 120 70"
        fill="#FF6B6B"
        stroke="#CC4444"
        stroke-width="2"
      />
      <path
        d="M 20 70 Q 45 55 70 70"
        fill="#FFD93D"
        stroke="#CC9900"
        stroke-width="1"
      />
      <path
        d="M 70 70 Q 95 55 120 70"
        fill="#74B9FF"
        stroke="#4499CC"
        stroke-width="1"
      />
      <line
        stroke="#8B4513"
        stroke-linecap="round"
        stroke-width="3"
        x1="70"
        x2="70"
        y1="70"
        y2="130"
      />
      <path
        d="M 70 130 Q 75 140 65 140"
        fill="none"
        stroke="#8B4513"
        stroke-linecap="round"
        stroke-width="3"
      />
      <!-- Body -->
      <ellipse
        cx="70"
        cy="155"
        fill="#74B9FF"
        rx="24"
        ry="28"
      />
      <!-- Raincoat -->
      <ellipse
        cx="70"
        cy="157"
        fill="#5BA3D9"
        rx="22"
        ry="26"
      />
      <!-- Head -->
      <ellipse
        cx="70"
        cy="105"
        fill="#FFDAB9"
        rx="26"
        ry="28"
      />
      <!-- Hair -->
      <ellipse
        cx="70"
        cy="83"
        fill="#8B4513"
        rx="26"
        ry="14"
      />
      <!-- Eyes (happy despite rain) -->
      <path
        d="M 58 103 Q 62 99 66 103"
        fill="none"
        stroke="#222"
        stroke-width="2.5"
      />
      <path
        d="M 74 103 Q 78 99 82 103"
        fill="none"
        stroke="#222"
        stroke-width="2.5"
      />
      <!-- Cheeks -->
      <ellipse
        cx="53"
        cy="110"
        fill="#FFB3C6"
        opacity="0.6"
        rx="7"
        ry="5"
      />
      <ellipse
        cx="87"
        cy="110"
        fill="#FFB3C6"
        opacity="0.6"
        rx="7"
        ry="5"
      />
      <!-- Smile -->
      <path
        d="M 60 115 Q 70 122 80 115"
        fill="none"
        stroke="#CC6633"
        stroke-linecap="round"
        stroke-width="2"
      />
      <!-- Boots -->
      <ellipse
        cx="58"
        cy="182"
        fill="#5BA3D9"
        rx="10"
        ry="14"
      />
      <ellipse
        cx="82"
        cy="182"
        fill="#5BA3D9"
        rx="10"
        ry="14"
      />
      <ellipse
        cx="57"
        cy="192"
        fill="#4A8AB5"
        rx="13"
        ry="7"
      />
      <ellipse
        cx="83"
        cy="192"
        fill="#4A8AB5"
        rx="13"
        ry="7"
      />
    </svg>

    <!-- Snowy: scarf + hat -->
    <svg
      v-else-if="condition === 'snowy'"
      class="chibi"
      viewBox="0 0 120 190"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Body with coat -->
      <ellipse
        cx="60"
        cy="140"
        fill="#E8F4FD"
        rx="28"
        ry="33"
      />
      <ellipse
        cx="60"
        cy="142"
        fill="#B0C4DE"
        rx="26"
        ry="31"
      />
      <!-- Coat buttons -->
      <circle
        cx="60"
        cy="128"
        fill="#778899"
        r="3"
      />
      <circle
        cx="60"
        cy="140"
        fill="#778899"
        r="3"
      />
      <circle
        cx="60"
        cy="152"
        fill="#778899"
        r="3"
      />
      <!-- Head -->
      <ellipse
        cx="60"
        cy="85"
        fill="#FFDAB9"
        rx="28"
        ry="30"
      />
      <!-- Winter hat -->
      <ellipse
        cx="60"
        cy="62"
        fill="#FF6B6B"
        rx="28"
        ry="10"
      />
      <rect
        fill="#CC4444"
        height="25"
        rx="8"
        width="48"
        x="36"
        y="42"
      />
      <ellipse
        cx="60"
        cy="40"
        fill="#FFD93D"
        rx="10"
        ry="10"
      />
      <!-- Hat stripe -->
      <rect
        fill="#FFD93D"
        height="6"
        rx="2"
        width="48"
        x="36"
        y="57"
      />
      <!-- Eyes -->
      <ellipse
        cx="50"
        cy="86"
        fill="#222"
        rx="7"
        ry="7"
      />
      <ellipse
        cx="70"
        cy="86"
        fill="#222"
        rx="7"
        ry="7"
      />
      <!-- Eye shine -->
      <circle
        cx="52"
        cy="83"
        fill="white"
        r="2"
      />
      <circle
        cx="72"
        cy="83"
        fill="white"
        r="2"
      />
      <!-- Rosy cheeks -->
      <ellipse
        cx="42"
        cy="94"
        fill="#FFB3C6"
        opacity="0.7"
        rx="8"
        ry="6"
      />
      <ellipse
        cx="78"
        cy="94"
        fill="#FFB3C6"
        opacity="0.7"
        rx="8"
        ry="6"
      />
      <!-- Smile -->
      <path
        d="M 50 100 Q 60 108 70 100"
        fill="none"
        stroke="#CC6633"
        stroke-linecap="round"
        stroke-width="2.5"
      />
      <!-- Scarf -->
      <ellipse
        cx="60"
        cy="112"
        fill="#FF6B6B"
        rx="30"
        ry="10"
      />
      <rect
        fill="#FF6B6B"
        height="28"
        rx="4"
        width="18"
        x="55"
        y="112"
      />
      <!-- Arms with mittens -->
      <ellipse
        cx="26"
        cy="130"
        fill="#B0C4DE"
        rx="9"
        ry="16"
        transform="rotate(-10 26 130)"
      />
      <ellipse
        cx="94"
        cy="130"
        fill="#B0C4DE"
        rx="9"
        ry="16"
        transform="rotate(10 94 130)"
      />
      <ellipse
        cx="20"
        cy="142"
        fill="#FF6B6B"
        rx="10"
        ry="10"
      />
      <ellipse
        cx="100"
        cy="142"
        fill="#FF6B6B"
        rx="10"
        ry="10"
      />
      <!-- Boots -->
      <ellipse
        cx="48"
        cy="170"
        fill="#8B6914"
        rx="11"
        ry="15"
      />
      <ellipse
        cx="72"
        cy="170"
        fill="#8B6914"
        rx="11"
        ry="15"
      />
      <ellipse
        cx="47"
        cy="182"
        fill="#6B4F10"
        rx="14"
        ry="7"
      />
      <ellipse
        cx="73"
        cy="182"
        fill="#6B4F10"
        rx="14"
        ry="7"
      />
    </svg>

    <!-- Cloudy / default -->
    <svg
      v-else
      class="chibi"
      viewBox="0 0 120 180"
      xmlns="http://www.w3.org/2000/svg"
    >
      <!-- Body -->
      <ellipse
        cx="60"
        cy="130"
        fill="#FFD93D"
        rx="28"
        ry="35"
      />
      <ellipse
        cx="60"
        cy="132"
        fill="#A8D8EA"
        rx="26"
        ry="33"
      />
      <!-- Head -->
      <ellipse
        cx="60"
        cy="75"
        fill="#FFDAB9"
        rx="32"
        ry="34"
      />
      <!-- Hair -->
      <ellipse
        cx="60"
        cy="50"
        fill="#8B4513"
        rx="32"
        ry="18"
      />
      <ellipse
        cx="35"
        cy="65"
        fill="#8B4513"
        rx="10"
        ry="14"
      />
      <ellipse
        cx="85"
        cy="65"
        fill="#8B4513"
        rx="10"
        ry="14"
      />
      <!-- Eyes -->
      <ellipse
        cx="48"
        cy="75"
        fill="#222"
        rx="8"
        ry="8"
      />
      <ellipse
        cx="72"
        cy="75"
        fill="#222"
        rx="8"
        ry="8"
      />
      <circle
        cx="50"
        cy="72"
        fill="white"
        r="2.5"
      />
      <circle
        cx="74"
        cy="72"
        fill="white"
        r="2.5"
      />
      <!-- Neutral expression -->
      <path
        d="M 51 88 Q 60 93 69 88"
        fill="none"
        stroke="#CC6633"
        stroke-linecap="round"
        stroke-width="2.5"
      />
      <!-- Arms -->
      <ellipse
        cx="28"
        cy="120"
        fill="#FFDAB9"
        rx="9"
        ry="18"
        transform="rotate(-15 28 120)"
      />
      <ellipse
        cx="92"
        cy="120"
        fill="#FFDAB9"
        rx="9"
        ry="18"
        transform="rotate(15 92 120)"
      />
      <!-- Legs -->
      <ellipse
        cx="48"
        cy="162"
        fill="#7BC67E"
        rx="10"
        ry="16"
      />
      <ellipse
        cx="72"
        cy="162"
        fill="#7BC67E"
        rx="10"
        ry="16"
      />
      <!-- Shoes -->
      <ellipse
        cx="47"
        cy="174"
        fill="#8B4513"
        rx="12"
        ry="7"
      />
      <ellipse
        cx="73"
        cy="174"
        fill="#8B4513"
        rx="12"
        ry="7"
      />
    </svg>
  </div>
</template>

<style scoped>
.chibi-wrapper {
  display: flex;
  justify-content: center;
  align-items: flex-end;
}

.chibi {
  width: 140px;
  height: auto;
  animation: bounce-slow 3s ease-in-out infinite;
  filter: drop-shadow(0 8px 16px rgba(0,0,0,0.2));
}
</style>
