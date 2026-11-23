<script>
import { computed, defineComponent, ref } from "vue";
import { useI18n } from "vue-i18n";
import { formatOpeningHours } from "@/content.js";

export default defineComponent({
  name: "FAQ",

  setup() {
    const { t, tm } = useI18n();
    const activeIndex = ref(null);
    const hours = computed(() => formatOpeningHours(t));

    const toggle = (index) => {
      activeIndex.value =
          activeIndex.value === index ? null : index;
    };

    return {
      t,
      tm,
      activeIndex,
      hours,
      toggle
    };
  }
});
</script>

<template>
  <section id="faq" class="faq-section">
    <div class="container">
      <div class="row justify-content-center">
        <div class="col-lg-8 text-center">

          <h2 class="section-title">
            {{ t("home.faq.title") }}
          </h2>

          <p class="faq-subtitle">
            {{ t("home.faq.subtitle") }}
          </p>
        </div>
      </div>

      <div class="row justify-content-center mt-4">
        <div class="col-lg-9">
          <div class="faq-list">
            <div
                v-for="(item, index) in tm('home.faq.questions')"
                :key="index"
                class="faq-item"
            >
              <button
                  type="button"
                  class="faq-question"
                  :class="{ open: activeIndex === index }"
                  :aria-expanded="activeIndex === index"
                  :aria-controls="`faq-answer-${index}`"
                  @click="toggle(index)"
              >
                <span>{{ item.question }}</span>

                <span class="faq-icon" aria-hidden="true">
                  <i
                      class="bi"
                      :class="
                      activeIndex === index
                        ? 'bi-dash'
                        : 'bi-plus'
                    "
                  ></i>
                </span>
              </button>

              <div
                  :id="`faq-answer-${index}`"
                  class="faq-answer"
                  :class="{ open: activeIndex === index }"
                  role="region"
                  :aria-label="item.question"
                  :inert="activeIndex !== index"
              >
                <div class="faq-answer-inner">
                  <div class="faq-answer-text">{{ t(`home.faq.questions.${index}.answer`, { hours }) }}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>

<style scoped>
.faq-section {
  padding: 5rem 0;
  background-color: #f8f8f7;
}

.section-title {
  margin-bottom: 1rem;
}

.faq-subtitle {
  max-width: 650px;
  margin: 0 auto;
  color: #64748b;
  line-height: 1.8;
}

.faq-list {
  border-top: 1px solid #e2e8f0;
}

.faq-item {
  background: white;
  border: 1px solid #e2e8f0;
  border-top: 0;
}

.faq-question {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 1.4rem 1.5rem;
  border: 0;
  background: white;
  color: var(--brand-dark);
  font-family: 'Montserrat', sans-serif;
  font-size: 1rem;
  font-weight: 600;
  text-align: left;
  transition: color 0.2s ease, background-color 0.2s ease;
  -webkit-tap-highlight-color: transparent;
}

.faq-question.open {
  color: var(--main-ink);
  background-color: #fcfcfb;
}
.faq-question:active {
  background-color: var(--main-tint);
}
@media (hover: hover) {
  .faq-question:hover {
    color: var(--main-ink);
    background-color: #fcfcfb;
  }
}
.faq-question:focus-visible {
  outline: 3px solid var(--main-ink);
  outline-offset: -3px;
}

.faq-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  width: 32px;
  height: 32px;
  margin-left: 1rem;
  border: 1px solid var(--main);
  color: var(--main-ink);
  font-size: 1.1rem;
  transition: background-color 0.2s ease, color 0.2s ease;
}

.faq-question.open .faq-icon {
  background-color: var(--main);
  color: var(--brand-dark);
}

.faq-answer {
  display: grid;
  grid-template-rows: 0fr;
  transition: grid-template-rows 0.3s ease;
}

.faq-answer.open {
  grid-template-rows: 1fr;
}

.faq-answer-inner {
  min-height: 0;
  overflow: hidden;
}

.faq-answer-text {
  padding: 0 1.5rem 1.5rem;
  color: #64748b;
  line-height: 1.8;
}

@media (max-width: 767.98px) {
  .faq-section {
    padding: 4rem 0;
  }

  .faq-question {
    padding: 1.2rem;
    font-size: 0.95rem;
  }

  .faq-answer-text {
    padding-left: 1.2rem;
    padding-right: 1.2rem;
  }
}

@media (prefers-reduced-motion: reduce) {
  .faq-answer,
  .faq-question,
  .faq-icon { transition: none; }
}
</style>
