import type { Transition } from 'motion/react'

export const EASE_SETTLE: [number, number, number, number] = [0.23, 1, 0.32, 1]

export const SPRING_SNAPPY: Transition = {
  type: 'spring',
  visualDuration: 0.32,
  bounce: 0.08,
}
