<script setup lang="ts">
import gsap from "gsap";
import { onMounted, onUnmounted, ref } from "vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import GraduationCap from "../../../components/icons/GraduationCap.vue";

import type { EducationEntry } from "../../../content/types";

const props = defineProps<{
  entry: EducationEntry;
  isLast?: boolean;
}>();

const tlRef = ref<gsap.core.Timeline | null>(null);
const wrapperRef = ref<HTMLDivElement | null>(null);

onMounted(() => {
  if (!wrapperRef.value || ScrollTrigger.isInViewport(wrapperRef.value)) {
    return;
  }

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: wrapperRef.value,
      start: "top bottom",
    },
  });
  tl.fromTo(
    wrapperRef.value,
    { opacity: 0, y: 24 },
    { opacity: 1, y: 0, duration: 0.5, ease: "power1.out" },
    0,
  );

  tlRef.value = tl;
});

onUnmounted(() => {
  if (tlRef.value) {
    tlRef.value.kill();
    tlRef.value = null;
  }
});
</script>

<template>
  <div class="education-card children-unclickable" ref="wrapperRef">
    <div class="education-card-marker">
      <div class="education-card-icon-wrapper">
        <GraduationCap class="education-card-icon" />
      </div>
      <div v-if="!props.isLast" class="education-card-line"></div>
    </div>
    <div class="education-card-content">
      <div class="education-card-header">
        <h3 class="education-card-institution">{{ props.entry.institution }}</h3>
        <span class="education-card-duration">{{ props.entry.duration }}</span>
      </div>
      <p v-if="props.entry.location" class="education-card-location">{{ props.entry.location }}</p>
      <p class="education-card-qualification">{{ props.entry.qualification }}</p>
      <p v-if="props.entry.score" class="education-card-score">{{ props.entry.score }}</p>
      <div v-if="props.entry.coursework?.length" class="education-card-coursework">
        <span v-for="course in props.entry.coursework" :key="course" class="education-card-chip">{{ course }}</span>
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.education-card {
  position: relative;
  display: flex;
  flex-direction: row;
  gap: var(--space-md);
  z-index: var(--z-index-layout);

  @include mixins.mq("md") {
    gap: var(--space-lg);
  }

  &-marker {
    display: flex;
    flex-direction: column;
    align-items: center;
    flex-shrink: 0;
  }

  &-icon {
    width: var(--icon-size-sm);
    color: var(--color-orange-400);
    --icon-color: var(--color-orange-400);
    --stroke-width: 4px;

    @include mixins.mq("md") {
      width: var(--icon-size-md);
    }

    &-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: var(--icon-size-lg);
      height: var(--icon-size-lg);
      flex-shrink: 0;
      border-radius: var(--radius-lg);
      background-color: var(--color-beige-500);

      @include mixins.mq("md") {
        width: 56px;
        height: 56px;
      }
    }
  }

  &-line {
    flex: 1;
    width: var(--stroke-md);
    min-height: var(--space-lg);
    margin-top: var(--space-xxs);
    margin-bottom: var(--space-xxs);
    background-color: var(--color-beige-600);
    border-radius: var(--radius-sm);
  }

  &-content {
    flex: 1;
    padding-top: var(--space-xxs);
    padding-bottom: var(--space-xl);
    display: flex;
    flex-direction: column;
    gap: var(--space-xxs);

    @include mixins.mq("md") {
      padding-bottom: var(--space-xxl);
    }
  }

  &-header {
    display: flex;
    flex-direction: column;
    gap: var(--space-xxs);

    @include mixins.mq("sm") {
      flex-direction: row;
      align-items: baseline;
      justify-content: space-between;
      gap: var(--space-sm);
    }
  }

  &-institution {
    font-size: var(--font-size-title-xs);
    font-weight: 700;
    color: var(--color-text-400);

    @include mixins.mq("md") {
      font-size: var(--font-size-title-sm);
    }
  }

  &-duration {
    font-size: var(--font-size-sm);
    font-weight: 700;
    color: var(--color-text-300);
    white-space: nowrap;

    @include mixins.mq("md") {
      font-size: var(--font-size-md);
    }
  }

  &-location {
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--color-text-300);

    @include mixins.mq("md") {
      font-size: var(--font-size-md);
    }
  }

  &-qualification {
    font-size: var(--font-size-md);
    font-weight: 700;
    color: var(--color-text-400);
    margin-top: var(--space-xxs);

    @include mixins.mq("md") {
      font-size: var(--font-size-lg);
    }
  }

  &-score {
    font-size: var(--font-size-sm);
    font-weight: 500;
    color: var(--color-text-300);

    @include mixins.mq("md") {
      font-size: var(--font-size-md);
    }
  }

  &-coursework {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    margin-top: var(--space-xs);
  }

  &-chip {
    border-radius: var(--radius-md);
    padding: calc(var(--space-xxs) - var(--stroke-md)) calc(var(--space-sm) - var(--stroke-md));
    border: var(--stroke-md) solid var(--color-grayscale-400);
    font-size: var(--font-size-xs);
    font-weight: 700;
    color: var(--color-text-400);
    white-space: nowrap;
  }
}
</style>
