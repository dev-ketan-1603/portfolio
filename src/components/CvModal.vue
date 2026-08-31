<script setup lang="ts">
import { watch } from "vue";
import { isCvModalOpen, closeCvModal } from "../composables/useCvModal";
import { CV_EMBED_URL, CV_VIEW_URL } from "../constants/cv";
import { t } from "../i18n/utils/translate";
import { playSound } from "../features/sounds/utils/sounds";
import Plus from "./icons/Plus.vue";
import ArrowRightLong from "./icons/ArrowRightLong.vue";

const handleClose = () => {
  playSound("click");
  closeCvModal();
};

const handleOpenFull = () => {
  playSound("click");
};

// Lock page scroll while the modal is open
watch(isCvModalOpen, (open) => {
  document.documentElement.style.overflow = open ? "hidden" : "";
});

const handleKeydown = (e: KeyboardEvent) => {
  if (e.key === "Escape" && isCvModalOpen.value) closeCvModal();
};

window.addEventListener("keydown", handleKeydown);
</script>

<template>
  <Transition name="cv-modal-fade">
    <div v-if="isCvModalOpen" class="cv-modal-backdrop" @click.self="handleClose">
      <div class="cv-modal">
        <div class="cv-modal-header">
          <span class="cv-modal-header-title">{{ t("cv-modal-title") }}</span>

          <div class="cv-modal-header-actions">
            <a
              :href="CV_VIEW_URL"
              target="_blank"
              rel="noopener noreferrer"
              class="cv-modal-open-full"
              data-cursor="circle-white"
              @click="handleOpenFull"
            >
              <span>{{ t("open-full-cv") }}</span>
              <ArrowRightLong class="cv-modal-open-full-icon" />
            </a>

            <button
              type="button"
              class="cv-modal-close"
              data-cursor="circle-white"
              :aria-label="t('close')"
              @click="handleClose"
            >
              <Plus class="cv-modal-close-icon" />
            </button>
          </div>
        </div>

        <div class="cv-modal-body">
          <iframe :src="CV_EMBED_URL" class="cv-modal-iframe" title="CV preview" allow="autoplay"></iframe>
        </div>
      </div>
    </div>
  </Transition>
</template>

<style scoped lang="scss">
.cv-modal-backdrop {
  position: fixed;
  inset: 0;
  z-index: var(--z-index-cv-modal);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: var(--space-md);
  background: rgba(45, 42, 36, 0.55);
  backdrop-filter: blur(6px);

  @include mixins.mq("md") {
    padding: var(--space-xxl);
  }
}

.cv-modal {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 900px;
  height: 100%;
  max-height: 900px;
  background: var(--color-background-400);
  border-radius: var(--radius-lg);
  overflow: hidden;
  box-shadow: 0 30px 80px rgba(0, 0, 0, 0.35);
}

.cv-modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-sm);
  padding: var(--space-sm) var(--space-md);
  border-bottom: var(--stroke-sm) solid var(--color-grayscale-500);
  flex-shrink: 0;

  &-title {
    font-family: "ProFontWindows";
    font-size: var(--font-size-sm);
    color: var(--color-text-400);
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
  }

  &-actions {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    flex-shrink: 0;
  }
}

.cv-modal-open-full {
  display: flex;
  align-items: center;
  gap: var(--space-xs);
  padding: var(--space-xs) var(--space-md);
  border-radius: var(--radius-xxl);
  background: var(--color-orange-400);
  color: var(--color-white-400);
  font-size: var(--font-size-sm);
  white-space: nowrap;
  transition: opacity 0.2s ease-in-out;

  @include mixins.hover {
    &:hover {
      opacity: 0.85;
    }
  }

  &-icon {
    width: var(--icon-size-xs);
    --icon-color: var(--color-white-400);
  }
}

.cv-modal-close {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: var(--color-grayscale-400);
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;

  @include mixins.hover {
    &:hover {
      background: var(--color-grayscale-500);
    }
  }

  &-icon {
    width: var(--icon-size-sm);
    transform: rotate(45deg);
    --icon-color: var(--color-text-400);
  }
}

.cv-modal-body {
  flex: 1;
  min-height: 0;
  background: var(--color-grayscale-400);
}

.cv-modal-iframe {
  width: 100%;
  height: 100%;
  border: none;
}

// Transition
.cv-modal-fade-enter-active,
.cv-modal-fade-leave-active {
  transition: opacity 0.25s ease-in-out;
}

.cv-modal-fade-enter-active .cv-modal,
.cv-modal-fade-leave-active .cv-modal {
  transition: transform 0.25s ease-in-out;
}

.cv-modal-fade-enter-from,
.cv-modal-fade-leave-to {
  opacity: 0;
}

.cv-modal-fade-enter-from .cv-modal,
.cv-modal-fade-leave-to .cv-modal {
  transform: scale(0.96);
}
</style>
