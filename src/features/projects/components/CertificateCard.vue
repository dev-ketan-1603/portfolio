<script setup lang="ts">
import gsap from "gsap";
import { onMounted, onUnmounted, ref } from "vue";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Link from "../../../components/Link.vue";
import Notch from "../../../components/Notch.vue";
import ButtonRound from "../../../components/ButtonRound.vue";
import ArrowRightLong from "../../../components/icons/ArrowRightLong.vue";
import Certificate from "../../../components/icons/Certificate.vue";
import { t } from "../../../i18n/utils/translate";

import type { CertificatePreview } from "../../../content/types";

const props = defineProps<{
  certificate: CertificatePreview;
}>();

const tlRef = ref<gsap.core.Timeline | null>(null);
const wrapperRef = ref<HTMLDivElement | null>(null);
const imageRef = ref<HTMLImageElement | null>(null);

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
  tl.fromTo(wrapperRef.value, { scale: 0.8 }, { scale: 1, duration: 0.4, ease: "power1.out" }, 0);
  if (imageRef.value) {
    tl.fromTo(imageRef.value, { scale: 1.2 }, { scale: 1, duration: 0.4, ease: "power1.out" }, 0);
  }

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
  <component
    :is="props.certificate.url ? Link : 'div'"
    class="certificate-card children-unclickable"
    :class="{ 'certificate-card-static': !props.certificate.url }"
    v-bind="
      props.certificate.url
        ? {
            external: true,
            href: props.certificate.url,
            'data-cursor': 'arrow-external',
            'data-sound': 'click',
            'data-hoversound': 'hover',
            'aria-label': t('switch-to-certificate', { certificate: props.certificate.title }),
          }
        : {}
    "
  >
    <div class="certificate-card-top" ref="wrapperRef">
      <div class="certificate-card-image-wrapper" v-if="props.certificate.image">
        <div class="certificate-card-image-container">
          <img :src="props.certificate.image" :alt="props.certificate.title" class="certificate-card-image" ref="imageRef" />
        </div>
      </div>
      <div class="certificate-card-icon-wrapper" v-else>
        <Certificate class="certificate-card-icon" />
      </div>
      <div v-if="props.certificate.url" class="certificate-card-overlay">
        <div class="certificate-card-edge">
          <ButtonRound class="certificate-card-button" variant="accent" renderAs="div">
            <ArrowRightLong class="certificate-card-button-arrow" />
          </ButtonRound>
        </div>
        <Notch class="certificate-card-notch certificate-card-notch-left" />
        <Notch class="certificate-card-notch certificate-card-notch-right" />
      </div>
    </div>
    <div class="certificate-card-content">
      <div class="certificate-card-copys">
        <h3 class="certificate-card-title">{{ props.certificate.title }}</h3>
        <p class="certificate-card-description">
          {{ props.certificate.issuer
          }}<template v-if="props.certificate.date"> · {{ props.certificate.date }}</template>
        </p>
      </div>
    </div>
  </component>
</template>

<style scoped lang="scss">
.certificate-card {
  --hover: 0;
  position: relative;
  display: block;
  border-radius: var(--radius-xl);
  z-index: var(--z-index-layout);
  transition: transform 0.25s cubic-bezier(0.25, 0.46, 0.45, 0.94);

  &::after {
    content: "";
    position: absolute;
    top: -8px;
    left: -8px;
    width: calc(100% + 16px);
    height: calc(100% + 16px);
    background-color: var(--color-grayscale-400);
    border-radius: var(--radius-xl);
    z-index: -1;
    opacity: 0;
    pointer-events: none;
    transition: opacity 0.1s ease-in-out;
  }

  &:not(&-static) {
    @include mixins.hover {
      &:hover {
        --hover: 1;
        transform: translateY(-6px);

        &::after {
          opacity: 1;
        }
      }
    }
  }

  &-static {
    cursor: default;
  }

  &-content {
    display: flex;
    flex-direction: column;
    gap: var(--space-md);
    padding-top: var(--space-xs);
  }

  &-overlay {
    @include mixins.hover {
      display: none;
    }
  }

  &-notch {
    position: absolute;
    color: var(--color-beige-400);
    --icon-color: var(--color-beige-400);
    transform: scale(-1) rotate(90deg);
    height: var(--radius-lg);

    &-left {
      bottom: 0;
      right: 50px;
    }

    &-right {
      bottom: 50px;
      right: 0;
    }
  }

  &-edge {
    position: absolute;
    bottom: -1px;
    right: -1px;
    background-color: var(--color-beige-400);
    padding-left: 6px;
    padding-top: 6px;
    border-radius: 32px 0 0 0;
    padding-right: 1px;
    padding-bottom: 1px;
  }

  &-button {
    &-arrow {
      transition: transform 0.1s ease-in-out;
      width: 100%;
      transform: rotate(calc(var(--hover) * -45deg));
    }
  }

  &-image {
    width: 100%;
    height: 100%;
    object-fit: cover;
    object-position: center;

    &-container {
      transition: transform 0.25s ease-in-out;
      transform: scale(calc(1 + var(--hover) * 0.05));
      aspect-ratio: 16/9;
      height: 100%;
    }

    &-wrapper {
      border-radius: var(--radius-lg);
      overflow: hidden;
      background-color: var(--color-beige-500);
      height: 100%;
      width: 100%;
      border: 1px solid var(--color-grayscale-500);
    }
  }

  &-icon {
    width: var(--icon-size-lg);
    color: var(--color-orange-400);
    --icon-color: var(--color-orange-400);
    --stroke-width: 4px;
    transition: transform 0.1s ease-in-out;
    transform: scale(calc(1 + var(--hover) * 0.05));

    &-wrapper {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 100%;
      height: 100%;
      border-radius: var(--radius-lg);
      background-color: var(--color-beige-500);
    }
  }

  &-top {
    position: relative;
    width: 100%;
    aspect-ratio: 16/9;
  }

  &-copys {
    display: flex;
    flex-direction: column;
  }

  &-title {
    font-size: var(--font-size-title-xs);
    font-weight: 700;
    color: var(--color-text-400);
  }

  &-description {
    font-size: var(--font-size-md);
    color: var(--color-text-300);
    font-weight: 500;
  }
}
</style>
