export { fadeUp, scaleIn, slideLeft, staggerContainer, viewportOnce } from '../utils/motion'

export const introBlur = {
  hidden: { opacity: 0, filter: 'blur(18px)' },
  visible: { opacity: 1, filter: 'blur(0px)' },
}

export const riseRotate = {
  hidden: { opacity: 0, y: 24, rotate: -4 },
  visible: { opacity: 1, y: 0, rotate: 0 },
}