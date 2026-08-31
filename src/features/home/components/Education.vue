<script setup lang="ts">
import { ref, watch, onMounted } from "vue";
import { education } from "../../../content/education";
import { locale } from "../../../i18n/store";
import EducationCard from "../../projects/components/EducationCard.vue";
import NotchSection from "../../../components/NotchSection.vue";
import Banner from "../../../components/Banner.vue";
import { t } from "../../../i18n/utils/translate";

import type { EducationEntry } from "../../../content/types";

const loadedEducation = ref<EducationEntry[] | null>(null);

const loadEducation = async () => {
  if (!locale.value) return;
  const func = education[locale.value as keyof typeof education];
  if (!func) return;
  const module = await func();
  loadedEducation.value = module.default;
};

watch(locale, loadEducation);

onMounted(loadEducation);
</script>

<template>
  <div class="education">
    <NotchSection class="education-notch-start" />
    <NotchSection class="education-notch-end" />
    <div class="grid">
      <div class="education-title">
        <Banner class="education-title-banner" :copy="t('academic')" size="sm" animated />
        <h2 class="education-title-copy">{{ t("education") }}</h2>
      </div>
    </div>
    <div class="grid">
      <div class="education-list">
        <EducationCard
          v-for="(entry, index) in loadedEducation"
          :key="entry.institution + entry.qualification"
          :entry="entry"
          :is-last="index === (loadedEducation?.length ?? 0) - 1"
        />
      </div>
    </div>
  </div>
</template>

<style scoped lang="scss">
.education {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  position: relative;
  width: 100%;
  gap: var(--space-xl);
  padding-left: var(--space-outer);
  padding-right: var(--space-outer);
  background-color: var(--color-beige-400);
  min-height: calc(var(--lvh) * 100 + var(--radius-xxl));
  padding-top: 96px;
  padding-bottom: 96px;

  @include mixins.mq("md") {
    padding-top: 144px;
    padding-bottom: 144px;
    gap: var(--space-xxl);
  }

  @include mixins.mq("lg") {
    gap: var(--space-xxxl);
  }

  &-title {
    position: relative;
    padding-top: var(--space-md);
    grid-column: 1 / 13;

    @include mixins.mq("md") {
      grid-column: 1 / 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / 8;
    }

    &-copy {
      font-weight: 900;
      letter-spacing: 0.02em;
      font-size: var(--font-size-title-md);

      @include mixins.mq("sm") {
        font-size: var(--font-size-title-lg);
      }

      @include mixins.mq("xl") {
        font-size: var(--font-size-title-xl);
      }
    }

    &-banner {
      position: absolute;
      top: 0;
      left: -8px;
      transform: translate(0, -20%) rotate(-4deg);

      @include mixins.mq("lg") {
        left: -16px;
        transform: translate(0, -20%) rotate(-6deg);
      }
    }
  }

  &-notch {
    &-start {
      position: absolute;
      top: 0;
      left: 0;
      transform: translateY(-100%);
      color: var(--color-beige-400);
      --icon-color: var(--color-beige-400);
    }

    &-end {
      position: absolute;
      bottom: 0;
      left: 0;
      color: var(--color-beige-600);
      --icon-color: var(--color-beige-600);
    }
  }

  &-list {
    max-width: 100%;
    flex: 1;
    grid-column: 1 / span 12;
    display: flex;
    flex-direction: column;

    @include mixins.mq("md") {
      grid-column: 1 / span 10;
    }

    @include mixins.mq("lg") {
      grid-column: 3 / span 8;
    }
  }
}
</style>
