<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from "vue";
import gsap from "gsap";
import { sceneWeights } from "../animations/scenes";
import { isCvModalOpen, openCvModal } from "../composables/useCvModal";
import { playSound } from "../features/sounds/utils/sounds";
import { t } from "../i18n/utils/translate";

const wrapperRef = ref<HTMLDivElement | null>(null);

let lastOpacity = -1;

const tick = () => {
  if (!wrapperRef.value) return;

  const visible = !isCvModalOpen.value && sceneWeights.hero > 0.7;
  const opacity = visible ? 1 : 0;

  if (opacity !== lastOpacity) {
    wrapperRef.value.style.opacity = String(opacity);
    wrapperRef.value.style.pointerEvents = visible ? "auto" : "none";
    lastOpacity = opacity;
  }
};

const handleClick = () => {
  playSound("click");
  openCvModal();
};

onMounted(() => {
  gsap.ticker.add(tick);
});

onBeforeUnmount(() => {
  gsap.ticker.remove(tick);
});
</script>

<template>
  <div ref="wrapperRef" class="cv-hint">
    <button type="button" class="cv-hint-inner" data-cursor="arrow" @click="handleClick">
      <span class="cv-hint-label">{{ t("cv-hint") }}</span>

      <svg
        class="cv-hint-arrow"
        viewBox="0 0 240 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        overflow="visible"
      >
        <defs>
          <marker
            id="cv-hint-arrowhead"
            viewBox="0 0 20 20"
            refX="16"
            refY="10"
            markerWidth="14"
            markerHeight="14"
            markerUnits="userSpaceOnUse"
            orient="auto"
          >
            <path
              d="M3 2L18 10L3 18"
              fill="none"
              stroke="var(--color-black-400)"
              stroke-width="4"
              stroke-linecap="round"
              stroke-linejoin="round"
            />
          </marker>
        </defs>
        <path
          d="M206 24C176 52 200 92 158 112C120 130 96 104 62 124C44 135 30 142 16 150"
          stroke="var(--color-black-400)"
          stroke-width="7"
          stroke-linecap="round"
          stroke-linejoin="round"
          marker-end="url(#cv-hint-arrowhead)"
        />
      </svg>
    </button>
  </div>
</template>

<style scoped lang="scss">
.cv-hint {
  position: fixed;
  top: 14%;
  right: 3%;
  z-index: var(--z-index-header-home);
  width: clamp(170px, 15vw, 240px);
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.3s ease-in-out;

  @include mixins.mq("md", "max") {
    display: none;
  }
}

.cv-hint-inner {
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  cursor: pointer;
  appearance: none;
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  font: inherit;
  animation: cvHintWiggle 3.2s var(--ease-power2-out) infinite;
  transform-origin: 80% 10%;
}

.cv-hint-label {
  display: inline-block;
  margin-bottom: var(--space-xs);
  font-family: "ProFontWindows";
  font-size: var(--font-size-md);
  font-weight: 700;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--color-black-400);
  transform: rotate(-3deg);
}

.cv-hint-arrow {
  width: 100%;
  height: auto;
}

@keyframes cvHintWiggle {
  0%,
  100% {
    transform: rotate(0deg);
  }
  50% {
    transform: rotate(-4deg);
  }
}
</style>
