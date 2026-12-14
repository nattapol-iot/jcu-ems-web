import { computed, readonly, ref } from 'vue'
const qa = '(max-width: 639.98px)'
const Ja = '(min-width: 1024px)'
function Ya() {
  return typeof window === 'undefined' || !window.matchMedia
    ? 'desktop'
    : window.matchMedia(qa).matches
      ? 'mobile'
      : window.matchMedia(Ja).matches
        ? 'desktop'
        : 'tablet'
}
const Xa = ref(Ya())
if (typeof window !== 'undefined' && window.matchMedia) {
  const e = () => (Xa.value = Ya())
  window.matchMedia(qa).addEventListener('change', e)
  window.matchMedia(Ja).addEventListener('change', e)
}
function useViewport() {
  return {
    viewport: readonly(Xa),
    isMobile: computed(() => Xa.value === 'mobile'),
    isTablet: computed(() => Xa.value === 'tablet'),
    isDesktop: computed(() => Xa.value === 'desktop'),
  }
}
export { useViewport }
