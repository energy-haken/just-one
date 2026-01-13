<script setup lang="ts">
import { computed } from 'vue'

import RedTriangle from '../assets/triangles/red_triangle.svg'
import BlueTriangle from '../assets/triangles/blue_triangle.svg'
import YellowTriangle from '../assets/triangles/yellow_triangle.svg'
import GreenTriangle from '../assets/triangles/green_triangle.svg'
import PinkTriangle from '../assets/triangles/pink_triangle.svg'
import OrangeTriangle from '../assets/triangles/orange_triangle.svg'

interface Triangle {
  id: number
  src: string
  size: number
  top: number
  left: number
  rotation: number
  opacity: number
}

const props = defineProps<{
  count?: number
}>()

const TRIANGLES: string[] = [
  RedTriangle,
  BlueTriangle,
  YellowTriangle,
  GreenTriangle,
  PinkTriangle,
  OrangeTriangle
]

function random(min: number, max: number): number {
  return Math.random() * (max - min) + min
}

const triangles = computed<Triangle[]>(() =>
  Array.from({ length: props.count ?? 20 }).map((_, i) => ({
    id: i,
    src: TRIANGLES[Math.floor(Math.random() * TRIANGLES.length)],
    size: random(40, 150),
    top: random(0, 100),
    left: random(0, 100),
    rotation: random(0, 360),
    opacity: random(0.2, 0.6)
  }))
)
</script>

<template>
  <div style="position: fixed; inset: 0; z-index: -10; pointer-events: none;">
    <img
      v-for="triangle in triangles"
      :key="triangle.id"
      :src="triangle.src"
      alt=""
      :style="{
        position: 'absolute',
        width: triangle.size + 'px',
        height: triangle.size + 'px',
        top: triangle.top + '%',
        left: triangle.left + '%',
        transform: `rotate(${triangle.rotation}deg)`,
        opacity: triangle.opacity
      }"
    />
  </div>
</template>
